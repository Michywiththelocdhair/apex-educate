// Runs once a day (see vercel.json). Sends renewal reminders 14 days before a plan renews,
// and the "3 days left" email to anyone whose renewal payment is still failing.
import { NextResponse } from "next/server";
import { and, eq, gt, isNull, lt } from "drizzle-orm";
import { db, licences, users } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { findPlan, formatPrice } from "@/lib/products";
import { sendEmail, siteUrl } from "@/lib/email";
import { renewalReminderEmail, accessEndingEmail } from "@/lib/emails/templates";

export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const now = Date.now();
  let reminders = 0, endings = 0;

  // 1. Renewal reminders: plans renewing in 13 to 15 days that haven't had a reminder for this renewal.
  const renewing = await db
    .select({ licence: licences, owner: users })
    .from(licences)
    .innerJoin(users, eq(users.id, licences.ownerId))
    .where(and(eq(licences.status, "active"), eq(licences.source, "stripe"), gt(licences.currentPeriodEnd, new Date(now + 13 * 864e5)), lt(licences.currentPeriodEnd, new Date(now + 15 * 864e5))));
  for (const { licence, owner } of renewing) {
    if (!licence.stripeSubscriptionId || !licence.currentPeriodEnd) continue;
    if (licence.renewalReminderSentFor?.getTime() === licence.currentPeriodEnd.getTime()) continue;
    const sub = await stripe().subscriptions.retrieve(licence.stripeSubscriptionId, { expand: ["default_payment_method"] });
    if (sub.cancel_at_period_end) continue;
    const found = findPlan(licence.productId, licence.planId);
    if (!found) continue;
    const pm = sub.default_payment_method;
    const card = pm && typeof pm === "object" && pm.card ? `${pm.card.brand[0].toUpperCase()}${pm.card.brand.slice(1)} ending ${pm.card.last4}` : "Card on file";
    const unit = sub.items.data[0]?.price.unit_amount ?? found.plan.price;
    await sendEmail({
      to: owner.email,
      ...renewalReminderEmail({
        name: owner.name.split(" ")[0],
        productName: found.product.name,
        planName: found.plan.name,
        renewsOn: licence.currentPeriodEnd,
        amount: `${formatPrice(unit * (sub.items.data[0]?.quantity ?? 1))} + VAT`,
        card,
        manageLink: `${siteUrl()}/account#billing`,
        resumeLink: `${siteUrl()}/learning`,
      }),
    });
    await db.update(licences).set({ renewalReminderSentFor: licence.currentPeriodEnd }).where(eq(licences.id, licence.id));
    reminders++;
  }

  // 2. "3 days left": still failing, grace period ends within 3 days.
  const ending = await db
    .select({ licence: licences, owner: users })
    .from(licences)
    .innerJoin(users, eq(users.id, licences.ownerId))
    .where(and(eq(licences.status, "past_due"), isNull(licences.accessEndingSentAt), lt(licences.graceUntil, new Date(now + 3 * 864e5)), gt(licences.graceUntil, new Date(now))));
  for (const { licence, owner } of ending) {
    const found = findPlan(licence.productId, licence.planId);
    if (!found || !licence.graceUntil) continue;
    await sendEmail({ to: owner.email, ...accessEndingEmail({ name: owner.name.split(" ")[0], productName: found.product.name, accessUntil: licence.graceUntil, manageLink: `${siteUrl()}/account#billing` }) });
    await db.update(licences).set({ accessEndingSentAt: new Date() }).where(eq(licences.id, licence.id));
    endings++;
  }

  return NextResponse.json({ reminders, endings });
}
