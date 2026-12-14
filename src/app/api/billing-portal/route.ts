// Sends a logged-in customer to Stripe's page for updating their card, seeing invoices or cancelling.
import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { siteUrl } from "@/lib/email";

export async function POST() {
  const user = await getUser();
  if (!user) return NextResponse.redirect(new URL("/login?next=/account", siteUrl()), 303);
  if (!user.stripeCustomerId) return NextResponse.redirect(new URL("/account?billing=none", siteUrl()), 303);
  const portal = await stripe().billingPortal.sessions.create({ customer: user.stripeCustomerId, return_url: `${siteUrl()}/account` });
  return NextResponse.redirect(portal.url, 303);
}
