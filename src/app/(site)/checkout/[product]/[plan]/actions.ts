"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { findPlan } from "@/lib/products";
import { stripe } from "@/lib/stripe";
import { siteUrl } from "@/lib/email";

export type CheckoutState = { errors?: Record<string, string> };

const schema = z.object({
  productId: z.string(),
  planId: z.string(),
  quantity: z.coerce.number().int().min(1).max(500).default(1),
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  email: z.email("Enter a valid email address"),
  organisation: z.string().trim().optional(),
  jobTitle: z.string().trim().optional(),
  forWhom: z.enum(["me", "someone-else"]).default("me"),
  learnerEmail: z.union([z.literal(""), z.email("Enter the learner's email address")]).optional(),
  terms: z.literal("on", { message: "Please agree to the terms and licence" }),
  newsletter: z.string().optional(),
});

export async function startCheckout(_: CheckoutState, form: FormData): Promise<CheckoutState> {
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { errors };
  }
  const d = parsed.data;
  if (d.forWhom === "someone-else" && !d.learnerEmail) return { errors: { learnerEmail: "Enter the learner's email address" } };
  const found = findPlan(d.productId, d.planId);
  if (!found || !found.plan.buyOnline) return { errors: { form: "This plan can't be bought online. Please request an invoice." } };
  const { product, plan } = found;
  if (!process.env.STRIPE_SECRET_KEY) return { errors: { form: "Payments aren't set up yet. Add STRIPE_SECRET_KEY to .env.local (see README)." } };

  const metadata = {
    productId: product.id,
    planId: plan.id,
    firstName: d.firstName,
    lastName: d.lastName,
    organisation: d.organisation ?? "",
    jobTitle: d.jobTitle ?? "",
    forWhom: d.forWhom,
    learnerEmail: d.learnerEmail ?? "",
    newsletter: d.newsletter ? "yes" : "no",
  };
  const recurring = plan.interval === "year";
  const taxRate = process.env.STRIPE_VAT_TAX_RATE_ID; // leave empty if Apex isn't charging VAT

  const session = await stripe().checkout.sessions.create({
    mode: recurring ? "subscription" : "payment",
    customer_email: d.email,
    ...(recurring ? {} : { customer_creation: "always" as const, invoice_creation: { enabled: true } }),
    line_items: [
      {
        quantity: plan.perSeat ? d.quantity : 1,
        tax_rates: taxRate ? [taxRate] : undefined,
        price_data: {
          currency: "gbp",
          unit_amount: plan.price,
          product_data: { name: `${product.name} · ${plan.name}`, description: plan.summary },
          ...(recurring ? { recurring: { interval: "year" as const } } : {}),
        },
      },
    ],
    billing_address_collection: "required",
    tax_id_collection: { enabled: true },
    custom_fields: [{ key: "po", label: { type: "custom", custom: "Purchase order number" }, type: "text", optional: true }],
    allow_promotion_codes: true,
    metadata,
    ...(recurring ? { subscription_data: { metadata } } : { payment_intent_data: { metadata } }),
    success_url: `${siteUrl()}/order-confirmed?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl()}/checkout/${product.id}/${plan.id}?cancelled=1`,
  });
  redirect(session.url!);
}
