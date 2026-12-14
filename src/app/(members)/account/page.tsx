import Link from "next/link";
import { eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { licencesFor } from "@/lib/access";
import { completionFor } from "@/lib/progress";
import { db, users, licenceMembers } from "@/lib/db";
import { products, formatPrice } from "@/lib/products";
import { learnChallengeApply } from "@/content/learn-challenge-apply";
import { allModules } from "@/content";
import { DetailsForm, InviteForm } from "./forms";
import { removeMember } from "./actions";

export const metadata = { title: "Your account" };
const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  const user = await requireUser("/account");
  const sp = await searchParams;
  const mine = await licencesFor(user.id);
  const teams = mine.filter((l) => l.role === "owner" && l.seats > 1);
  const lcaModules = allModules(learnChallengeApply);

  const teamData = await Promise.all(
    teams.map(async (l) => {
      const members = await db.select({ user: users, role: licenceMembers.role }).from(licenceMembers).innerJoin(users, eq(users.id, licenceMembers.userId)).where(eq(licenceMembers.licenceId, l.id));
      const others = members.filter((m) => m.user.id !== user.id);
      const completion = l.productId === "lca" ? await completionFor(others.map((m) => m.user.id), "learn-challenge-apply/") : new Map<string, Set<string>>();
      return { licence: l, members: others, completion };
    }),
  );

  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "36px" }}>
        <div className="stack" style={{ ["--gap" as string]: "12px" }}>
          <p className="eyebrow">Account</p>
          <h1 className="h1">Your account</h1>
        </div>
        <div className="grid-2" style={{ alignItems: "start" }}>
          <section className="card">
            <h2 className="h3">Your details</h2>
            <DetailsForm name={user.name} email={user.email} organisation={user.organisation ?? ""} />
          </section>
          <section className="card">
            <h2 className="h3">Signed-in device</h2>
            <p className="p" style={{ fontSize: 15 }}>For security, your account can be used on one device at a time. Logging in somewhere else signs you out here.</p>
            <Link href="/reset-password" className="textlink">Change your password ↗</Link>
          </section>
        </div>

        <section id="billing" className="card">
          <h2 className="h3">Your access</h2>
          {sp.billing === "none" && <p className="notice">There are no card payments on your account. If you pay by invoice, email admin@apex-educate.co.uk for copies.</p>}
          {mine.length === 0 && <p className="p">You don't have any plans yet.</p>}
          <div className="doclist">
            {mine.map((l) => {
              const product = products.find((p) => p.id === l.productId);
              const plan = product?.plans.find((p) => p.id === l.planId);
              const status = l.lifetime ? "Lifetime access" : l.state === "grace" ? `Payment failed · access until ${fmt(l.graceUntil)}` : l.state === "paused" ? "Paused" : l.source === "stripe" ? `Renews ${fmt(l.currentPeriodEnd)}` : `Expires ${fmt(l.currentPeriodEnd)}`;
              return (
                <div key={l.id} className="docrow" style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 16 }}>{product?.name}{l.edition ? ` (${l.edition[0].toUpperCase() + l.edition.slice(1)} edition)` : ""}</span>
                    <span className="docrow__meta">{l.role === "member" ? `Provided by ${l.organisation ?? "your organisation"}` : `${plan?.name}${plan && plan.price ? ` · ${formatPrice(plan.price)} + VAT${plan.interval === "year" ? " a year" : ""}` : ""}`} · {status}</span>
                  </span>
                  <span className="small" style={l.state === "grace" ? { color: "#8a3f14" } : undefined}>{l.role === "owner" && l.source === "stripe" ? "Card" : l.role === "owner" ? "Invoice" : "Team member"}</span>
                </div>
              );
            })}
          </div>
          {user.stripeCustomerId && (
            <form action="/api/billing-portal" method="post" className="row">
              <button className="btn">Update card, see receipts or cancel</button>
              <span className="small">Opens our payment provider, Stripe.</span>
            </form>
          )}
        </section>

        {teamData.map(({ licence, members, completion }) => {
          const product = products.find((p) => p.id === licence.productId);
          return (
            <section key={licence.id} className="card">
              <h2 className="h3">Your team: {product?.name}</h2>
              <p className="p" style={{ fontSize: 15 }}>Each person you invite gets their own login. You can see which modules each person has finished, never what they've written.</p>
              <span className="small">{members.length} of {licence.seats} places used</span>
              <InviteForm licenceId={licence.id} />
              {members.length > 0 && (
                <table className="table">
                  <thead><tr><th>Name</th><th>Status</th>{licence.productId === "lca" && <th>Modules finished</th>}<th><span className="sr-only">Actions</span></th></tr></thead>
                  <tbody>
                    {members.map(({ user: m }) => {
                      const finished = lcaModules.filter((mod) => completion.get(m.id)?.has(`learn-challenge-apply/${mod.id}`)).length;
                      return (
                        <tr key={m.id}>
                          <td>{m.name || m.email}<br /><span className="small">{m.email}</span></td>
                          <td>{m.passwordHash ? "Active" : "Invite sent"}</td>
                          {licence.productId === "lca" && <td>{finished} of {lcaModules.length}</td>}
                          <td style={{ textAlign: "right" }}>
                            <form action={removeMember}>
                              <input type="hidden" name="licenceId" value={licence.id} />
                              <input type="hidden" name="userId" value={m.id} />
                              <button className="btn btn--outline" style={{ minHeight: 40, padding: "0 14px" }} aria-label={`Remove ${m.name || m.email}`}>Remove</button>
                            </form>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
