import Link from "next/link";
import { redirect } from "next/navigation";
import { stripe } from "@/lib/stripe";
import { fulfilCheckout } from "@/lib/fulfil";
import { findPlan, formatPrice } from "@/lib/products";

export const metadata = { title: "Order confirmed", robots: { index: false } };

export default async function OrderConfirmed({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  if (!session_id) redirect("/");
  const session = await stripe().checkout.sessions.retrieve(session_id);
  // Normally the Stripe webhook does this; running it here too means access is ready even if the webhook is slow.
  if (session.payment_status === "paid") await fulfilCheckout(session_id);
  const found = findPlan(session.metadata?.productId ?? "", session.metadata?.planId ?? "");
  const email = session.customer_details?.email ?? "";
  const someoneElse = session.metadata?.forWhom === "someone-else";
  const steps = [
    ["Set your password", `We've emailed a link to ${email}. It works for 7 days.`],
    ["Open My Learning", "Everything you've bought is waiting there."],
    ["Keep your receipt", "Stripe has emailed your receipt. You can also find it in your account."],
  ];

  return (
    <section className="bg-cream">
      <div className="container section">
        <div className="gcols" style={{ ["--cols" as string]: "minmax(0, 1.4fr) minmax(0, 1fr)", gap: "clamp(28px, 4vw, 56px)", alignItems: "start" }}>
          <div className="stack" style={{ ["--gap" as string]: "28px" }}>
            <div className="stack" style={{ ["--gap" as string]: "12px" }}>
              <p className="eyebrow eyebrow--orange">Order confirmed</p>
              <h1 className="h1">You're in. {found?.product.name ?? "Your order"} is ready.</h1>
              <p className="lead">Thank you for your order. We've sent a confirmation to {email}.</p>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 18 }}>
              {steps.map(([t, d], i) => (
                <li key={t} style={{ display: "flex", gap: 16 }}>
                  <span style={{ flex: "0 0 32px", height: 32, borderRadius: "50%", background: "var(--navy)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                  <span className="stack" style={{ ["--gap" as string]: "4px" }}><span className="h3" style={{ fontSize: 20 }}>{t}</span><span className="p">{d}</span></span>
                </li>
              ))}
            </ol>
            <div className="row"><Link href="/learning" className="btn">Go to My Learning</Link><Link href="/login" className="textlink">Log in</Link></div>
            {someoneElse && <p className="small" style={{ margin: 0 }}>Bought it for a colleague? We've emailed them their login too.</p>}
            <p className="small" style={{ margin: 0 }}>Questions? <a href="mailto:admin@apex-educate.co.uk">admin@apex-educate.co.uk</a></p>
          </div>
          <aside className="card">
            <p className="eyebrow">Order summary</p>
            <span className="h3">{found?.product.name}</span>
            <table className="table" style={{ fontSize: 15 }}>
              <tbody>
                <tr><td>Plan</td><td style={{ textAlign: "right" }}>{found?.plan.name}</td></tr>
                <tr><td>Paid</td><td style={{ textAlign: "right" }}>{formatPrice(session.amount_total ?? 0, { decimals: true })}</td></tr>
                <tr><td>Date</td><td style={{ textAlign: "right" }}>{new Date(session.created * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</td></tr>
              </tbody>
            </table>
          </aside>
        </div>
      </div>
    </section>
  );
}
