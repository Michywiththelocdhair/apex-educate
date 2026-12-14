// Turns a paid Stripe checkout into an account and a licence. Safe to run more than once for the
// same checkout: the order table makes sure each checkout is only fulfilled once.
import "server-only";
import type Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db, users, licences, licenceMembers, orders } from "./db";
import { findPlan } from "./products";
import { stripe, periodEnd } from "./stripe";
import { createPasswordToken } from "./auth";
import { sendEmail, siteUrl } from "./email";
import { welcomeEmail, inviteEmail } from "./emails/templates";

async function findOrCreateUser(email: string, name: string, organisation?: string | null) {
  const clean = email.trim().toLowerCase();
  const [existing] = await db.select().from(users).where(eq(users.email, clean)).limit(1);
  if (existing) return existing;
  const [created] = await db.insert(users).values({ email: clean, name, organisation: organisation || null }).returning();
  return created;
}

export async function fulfilCheckout(sessionId: string) {
  const [done] = await db.select().from(orders).where(eq(orders.stripeSessionId, sessionId)).limit(1);
  if (done) return done;

  const session = await stripe().checkout.sessions.retrieve(sessionId, { expand: ["subscription", "line_items"] });
  if (session.payment_status !== "paid" && session.payment_status !== "no_payment_required") return null;

  const m = session.metadata ?? {};
  const found = findPlan(m.productId ?? "", m.planId ?? "");
  if (!found) throw new Error(`Unknown product in checkout ${sessionId}`);
  const { product, plan } = found;
  const quantity = session.line_items?.data[0]?.quantity ?? 1;

  // Claim the order first, so two requests at once can't both create a licence.
  const [order] = await db
    .insert(orders)
    .values({ stripeSessionId: sessionId, productId: product.id, planId: plan.id, amountTotal: session.amount_total ?? 0, amountTax: session.total_details?.amount_tax ?? 0 })
    .onConflictDoNothing()
    .returning();
  if (!order) return null;

  const email = session.customer_details?.email ?? session.customer_email ?? "";
  const name = [m.firstName, m.lastName].filter(Boolean).join(" ");
  const buyer = await findOrCreateUser(email, name, m.organisation);
  const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
  if (customerId && buyer.stripeCustomerId !== customerId) await db.update(users).set({ stripeCustomerId: customerId }).where(eq(users.id, buyer.id));
  await db.update(orders).set({ userId: buyer.id }).where(eq(orders.id, order.id));

  const sub = typeof session.subscription === "object" ? session.subscription : null;
  const [licence] = await db
    .insert(licences)
    .values({
      productId: product.id,
      planId: plan.id,
      ownerId: buyer.id,
      organisation: m.organisation || null,
      seats: plan.perSeat ? quantity : plan.seats,
      lifetime: plan.interval === "once",
      source: "stripe",
      stripeSubscriptionId: sub?.id ?? null,
      currentPeriodEnd: sub ? periodEnd(sub) : null,
    })
    .returning();

  const learnerEmail = (m.learnerEmail ?? "").trim().toLowerCase();
  const buyingForSomeoneElse = m.forWhom === "someone-else" && learnerEmail && learnerEmail !== buyer.email;
  await db.insert(licenceMembers).values({ licenceId: licence.id, userId: buyer.id, role: "owner" });

  if (buyer.passwordHash) {
    await sendEmail({ to: buyer.email, ...welcomeEmail(buyer.name, product.name, `${siteUrl()}/login`) });
  } else {
    const token = await createPasswordToken(buyer.id, "invite");
    await sendEmail({ to: buyer.email, ...welcomeEmail(buyer.name, product.name, `${siteUrl()}/set-password?token=${token}`) });
  }

  if (buyingForSomeoneElse) {
    const learner = await findOrCreateUser(learnerEmail, "", m.organisation);
    await db.insert(licenceMembers).values({ licenceId: licence.id, userId: learner.id, role: "member" }).onConflictDoNothing();
    const link = learner.passwordHash ? `${siteUrl()}/login` : `${siteUrl()}/set-password?token=${await createPasswordToken(learner.id, "invite", name || buyer.email)}`;
    await sendEmail({ to: learner.email, ...inviteEmail(name || buyer.email, m.organisation || null, product.name, link) });
  }

  if (m.newsletter === "yes") {
    await fetch(`${siteUrl()}/api/newsletter`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: buyer.email }) }).catch(() => {});
  }
  return order;
}
