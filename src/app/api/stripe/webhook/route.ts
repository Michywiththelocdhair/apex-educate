// Stripe tells us about payments here. In the Stripe dashboard, add a webhook endpoint for
// https://YOUR-SITE/api/stripe/webhook with the events listed in README → Stripe.
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db, licences, users } from "@/lib/db";
import { stripe, periodEnd, invoiceSubscriptionId } from "@/lib/stripe";
import { fulfilCheckout } from "@/lib/fulfil";
import { findPlan, formatPrice } from "@/lib/products";
import { sendEmail, siteUrl } from "@/lib/email";
import { paymentFailedEmail } from "@/lib/emails/templates";

const GRACE_DAYS = 14;

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) return NextResponse.json({ error: "Not configured" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), sig, secret);
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      await fulfilCheckout(event.data.object.id);
      break;

    case "invoice.paid": {
      const subId = invoiceSubscriptionId(event.data.object);
      if (!subId) break;
      const sub = await stripe().subscriptions.retrieve(subId);
      await db.update(licences).set({ status: "active", currentPeriodEnd: periodEnd(sub), graceUntil: null, accessEndingSentAt: null }).where(eq(licences.stripeSubscriptionId, subId));
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object;
      const subId = invoiceSubscriptionId(invoice);
      if (!subId || invoice.billing_reason === "subscription_create") break;
      const [licence] = await db.select().from(licences).where(eq(licences.stripeSubscriptionId, subId)).limit(1);
      if (!licence) break;
      if (licence.graceUntil) break; // already in the grace period: we've emailed them
      const graceUntil = new Date(Date.now() + GRACE_DAYS * 864e5);
      await db.update(licences).set({ status: "past_due", graceUntil }).where(eq(licences.id, licence.id));
      const [owner] = await db.select().from(users).where(eq(users.id, licence.ownerId)).limit(1);
      const found = findPlan(licence.productId, licence.planId);
      if (owner && found) {
        await sendEmail({
          to: owner.email,
          ...paymentFailedEmail({
            name: owner.name.split(" ")[0],
            productName: found.product.name,
            planName: found.plan.name,
            amount: formatPrice(invoice.amount_due, { decimals: true }),
            accessUntil: graceUntil,
            nextTry: invoice.next_payment_attempt ? new Date(invoice.next_payment_attempt * 1000) : null,
            manageLink: `${siteUrl()}/account#billing`,
          }),
        });
      }
      break;
    }

    case "customer.subscription.updated": {
      const sub = event.data.object;
      const status = sub.status === "active" || sub.status === "trialing" ? "active" : sub.status === "past_due" || sub.status === "unpaid" ? "past_due" : sub.status === "canceled" ? "cancelled" : undefined;
      await db.update(licences).set({ currentPeriodEnd: periodEnd(sub), ...(status ? { status } : {}) }).where(eq(licences.stripeSubscriptionId, sub.id));
      break;
    }

    case "customer.subscription.deleted":
      await db.update(licences).set({ status: "cancelled" }).where(eq(licences.stripeSubscriptionId, event.data.object.id));
      break;
  }
  return NextResponse.json({ received: true });
}
