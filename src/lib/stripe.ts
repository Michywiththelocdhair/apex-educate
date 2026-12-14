import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

/** The Stripe client. Set STRIPE_SECRET_KEY in .env.local (use a test key, sk_test_..., while building). */
export function stripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is missing. See README → Stripe.");
  return (client ??= new Stripe(key));
}

export const periodEnd = (sub: Stripe.Subscription) => {
  const end = sub.items.data[0]?.current_period_end;
  return end ? new Date(end * 1000) : null;
};

export const invoiceSubscriptionId = (inv: Stripe.Invoice) => {
  const s = inv.parent?.subscription_details?.subscription;
  return typeof s === "string" ? s : s?.id ?? null;
};
