import Link from "next/link";
import { notFound } from "next/navigation";
import { findPlan, formatPrice, VAT_RATE } from "@/lib/products";
import { CheckoutForm } from "./CheckoutForm";

export const metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage({ params, searchParams }: { params: Promise<{ product: string; plan: string }>; searchParams: Promise<{ quantity?: string; cancelled?: string }> }) {
  const { product: productId, plan: planId } = await params;
  const sp = await searchParams;
  const found = findPlan(productId, planId);
  if (!found || !found.plan.buyOnline) notFound();
  const { product, plan } = found;
  const quantity = plan.perSeat ? Math.max(1, Math.min(500, Number(sp.quantity) || 1)) : 1;
  const subtotal = plan.price * quantity;
  const vatOn = Boolean(process.env.STRIPE_VAT_TAX_RATE_ID); // VAT is only added once a Stripe tax rate is set
  const vat = vatOn ? Math.round(subtotal * VAT_RATE) : 0;
  const total = subtotal + vat;
  const recurring = plan.interval === "year";

  return (
    <section className="bg-cream">
      <div className="container section--tight" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
        <div className="stack" style={{ ["--gap" as string]: "12px", marginBottom: 36 }}>
          <p className="eyebrow">Checkout</p>
          <h1 className="h1">Complete your order</h1>
          <p className="lead">Three short steps. You'll have access as soon as payment goes through.</p>
        </div>
        <div className="gcols" style={{ ["--cols" as string]: "minmax(0, 1.4fr) minmax(0, 1fr)", gap: "clamp(28px, 4vw, 56px)", alignItems: "start" }}>
          <div className="card" style={{ padding: "clamp(22px, 3vw, 40px)" }}>
            <CheckoutForm productId={product.id} planId={plan.id} quantity={quantity} cancelled={!!sp.cancelled} payLabel={`Continue to payment · ${formatPrice(total, { decimals: true })}`} />
          </div>
          <aside className="card" style={{ position: "sticky", top: 24 }} aria-label="Your order">
            <p className="eyebrow">Your order</p>
            <div className="stack" style={{ ["--gap" as string]: "6px" }}>
              <span className="h3">{product.name}</span>
              <span className="small">{plan.name} · {plan.summary}{plan.perSeat ? ` · ${quantity} participant${quantity > 1 ? "s" : ""}` : ""}</span>
            </div>
            <ul className="ticks" style={{ fontSize: 15 }}>
              {product.includes.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <table className="table" style={{ fontSize: 15 }}>
              <tbody>
                <tr><td>Subtotal</td><td style={{ textAlign: "right" }}>{formatPrice(subtotal, { decimals: true })}</td></tr>
                {vatOn && <tr><td>VAT (20%)</td><td style={{ textAlign: "right" }}>{formatPrice(vat, { decimals: true })}</td></tr>}
                <tr><td><strong>Total today</strong></td><td style={{ textAlign: "right" }}><strong>{formatPrice(total, { decimals: true })}</strong></td></tr>
              </tbody>
            </table>
            {recurring ? (
              <p className="small" style={{ margin: 0 }}>Renews automatically every 12 months unless you cancel. We email you 14 days before, and you can cancel any time from your account.</p>
            ) : (
              <p className="small" style={{ margin: 0 }}>One-off payment. Lifetime access, no renewals.</p>
            )}
            {product.id === "lca" && (
              <div className="notice" style={{ flexDirection: "column", gap: 4 }}>
                <strong style={{ fontWeight: 600 }}>Buying for a team?</strong>
                <span>Team plans start at £1,500 + VAT a year and can be paid by invoice. <Link href="/learn-challenge-apply#pricing">See team plans</Link></span>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
