import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { licencesFor } from "@/lib/access";
import { doneKeys } from "@/lib/progress";
import { products } from "@/lib/products";
import { learnChallengeApply } from "@/content/learn-challenge-apply";
import { allModules } from "@/content";

export const metadata = { title: "My Learning" };

const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser("/learning");
  const { welcome } = await searchParams;
  const mine = await licencesFor(user.id);
  const visible = mine.filter((l) => l.state !== "paused");
  const grace = mine.find((l) => l.state === "grace" && l.role === "owner");

  // Learn, Challenge, Apply progress for the "continue" card
  const lca = visible.find((l) => l.productId === "lca");
  const modules = allModules(learnChallengeApply);
  const done = lca ? await doneKeys(user.id, "learn-challenge-apply/") : new Set<string>();
  const finished = modules.filter((m) => done.has(`learn-challenge-apply/${m.id}`)).length;
  const next = modules.find((m) => !done.has(`learn-challenge-apply/${m.id}`));
  const pct = Math.round((finished / modules.length) * 100);
  const first = user.name.split(" ")[0];

  return (
    <>
      {grace && (
        <div role="alert" style={{ background: "var(--orange-pale)", borderBottom: "1px solid #e3c3ae" }}>
          <div className="container" style={{ paddingTop: 16, paddingBottom: 16, display: "flex", flexWrap: "wrap", gap: "12px 24px", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ flex: "1 1 400px", lineHeight: 1.55, color: "#5a2a0d" }}><strong>We couldn't take your renewal payment.</strong> Your access continues until {fmt(grace.graceUntil)}. Update your card to keep it.</span>
            <form action="/api/billing-portal" method="post"><button className="btn btn--orange" style={{ minHeight: 44 }}>Update payment</button></form>
          </div>
        </div>
      )}
      <section className="container section--tight" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
        <div className="stack" style={{ ["--gap" as string]: "48px" }}>
          <div className="stack" style={{ ["--gap" as string]: "12px" }}>
            <p className="eyebrow">My Learning</p>
            <h1 className="h1">{welcome ? `Welcome, ${first || "and thank you"}.` : `Welcome back${first ? `, ${first}` : ""}.`}</h1>
          </div>

          {lca && next && (
            <Link href={`/learning/learn-challenge-apply/${next.id}`} className="stack-mobile" style={{ display: "flex", alignItems: "center", gap: 32, background: "var(--navy)", color: "#fff", textDecoration: "none", borderRadius: 8, padding: "clamp(22px, 3vw, 32px)" }}>
              <div className="stack" style={{ ["--gap" as string]: "10px", flex: 1, minWidth: 0 }}>
                <p className="eyebrow eyebrow--light">{finished ? "Continue where you left off" : "Start here"}</p>
                <span style={{ fontFamily: "var(--serif-display)", fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.15 }}>Learn, Challenge, Apply · {next.title}</span>
                <span style={{ fontSize: 14, color: "#c9d6dd" }}>{next.section.title} section · Module {next.index + 1} of {next.section.modules.length}</span>
                <div className="progress" style={{ background: "rgba(255,255,255,0.2)" }}><span style={{ width: `${pct}%`, background: "var(--orange)" }} /></div>
                <span style={{ fontSize: 13, color: "#c9d6dd" }}>{finished} of {modules.length} modules complete</span>
              </div>
              <span className="btn btn--orange">{finished ? "Resume" : "Start"}</span>
            </Link>
          )}

          <div className="stack" style={{ ["--gap" as string]: "18px" }}>
            <h2 className="h2" style={{ fontSize: "clamp(24px, 2.2vw, 30px)" }}>Your courses and resources</h2>
            {visible.length === 0 ? (
              <div className="card">
                <p className="p">You don't have any courses or resources yet. If your organisation has bought a plan, ask the person who manages it to add you.</p>
                <div><Link href="/schools" className="btn btn--outline">Browse what's available</Link></div>
              </div>
            ) : (
              <div className="grid-3">
                {visible.map((l) => {
                  const product = products.find((p) => p.id === l.productId)!;
                  const plan = product.plans.find((p) => p.id === l.planId);
                  const status = l.lifetime ? "Lifetime access" : l.state === "grace" ? `Payment failed · access until ${fmt(l.graceUntil)}` : l.currentPeriodEnd ? `${l.source === "stripe" ? "Renews" : "Expires"} ${fmt(l.currentPeriodEnd)}` : "";
                  return (
                    <Link key={l.id} href={product.memberPage} className="card card--link" style={{ minHeight: 280 }}>
                      <p className="eyebrow">{product.kind}</p>
                      <span className="h3" style={{ fontSize: 26 }}>{product.name}</span>
                      {l.edition && <span className="tag tag--sand">{l.edition[0].toUpperCase() + l.edition.slice(1)} edition</span>}
                      <span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                        {product.id === "lca" && <><div className="progress"><span style={{ width: `${pct}%` }} /></div><span className="small">{pct}% complete</span></>}
                        <span className="small" style={l.state === "grace" ? { color: "#8a3f14" } : undefined}>{plan?.name}{status ? ` · ${status}` : ""}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
