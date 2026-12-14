import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys } from "@/lib/progress";
import { cohort, months, opensOn } from "@/content/equilead";
import { BackLink, NoAccess, StatusIcon } from "@/components/members/ui";

export const metadata = { title: "EquiLead" };

export default async function EquiLeadYear() {
  const user = await requireUser("/learning/equilead");
  if (!(await accessTo(user.id, "equilead"))) return <NoAccess product="the EquiLead Programme" page="/equilead" />;
  const done = await doneKeys(user.id, "equilead/");
  const now = new Date();
  const open = months.filter((_, i) => opensOn(i) <= now);
  const current = open[open.length - 1] ?? months[0];
  const finished = months.filter((m) => done.has(`equilead/${m.id}`)).length;

  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "40px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink />
          <p className="eyebrow">Programme · {cohort.name}</p>
          <h1 className="h1">EquiLead</h1>
          <span className="small">{finished} of {months.length} workbooks complete</span>
        </div>
        <div className="grid-3" style={{ alignItems: "stretch" }}>
          <Link href={`/learning/equilead/${current.id}`} className="card card--link" style={{ background: "var(--navy)", color: "#fff", borderColor: "var(--navy)" }}>
            <p className="eyebrow eyebrow--light">This month · {current.month}</p>
            <span className="h3" style={{ color: "#fff" }}>{current.title}</span>
            <span style={{ fontSize: 14, color: "#c9d6dd" }}>Workbook: {current.parts.length} parts · about 40 minutes</span>
            <span className="btn btn--orange" style={{ marginTop: "auto", alignSelf: "flex-start" }}>{done.has(`equilead/${current.id}`) ? "Review workbook" : "Continue workbook"}</span>
          </Link>
          <div className="card">
            <p className="eyebrow">Your accountability partner</p>
            <p className="p">[Partner name], [School]. Next check-in: [date].</p>
            <a href="mailto:" className="textlink" style={{ marginTop: "auto" }}>Message your partner ↗</a>
          </div>
          <div className="card">
            <p className="eyebrow">{current.month} discussion</p>
            <p className="p">Ask questions and share challenges with the cohort. Rachel checks in every week.</p>
            <Link href="/learning/equilead/discussion" className="btn btn--outline" style={{ marginTop: "auto", alignSelf: "flex-start" }}>Join the conversation</Link>
          </div>
        </div>
        <section className="card" style={{ padding: "clamp(22px, 3vw, 40px)" }}>
          <h2 className="h2">Your year</h2>
          <p className="p">A new workbook opens each month. Earlier months stay open, so you can go back to your answers at any time.</p>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid var(--line)" }}>
            {months.map((m, i) => {
              const opens = opensOn(i);
              const isOpen = opens <= now;
              const isDone = done.has(`equilead/${m.id}`);
              const row = (
                <>
                  <StatusIcon state={isDone ? "done" : m.id === current.id ? "now" : "todo"} />
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><span className="small">{m.month}</span><span style={{ fontSize: 17 }}>{m.title}</span></span>
                  <span className="small">{isDone ? "Complete" : isOpen ? (m.id === current.id ? "In progress" : "Open") : `Opens ${opens.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`}</span>
                </>
              );
              const style = { display: "grid", gridTemplateColumns: "22px minmax(0, 1fr) auto", gap: 14, alignItems: "center", padding: "16px 0", borderTop: "1px solid var(--line)", color: isOpen ? "var(--ink)" : "var(--muted)", textDecoration: "none" } as const;
              return <li key={m.id}>{isOpen ? <Link href={`/learning/equilead/${m.id}`} style={style}>{row}</Link> : <div style={style}>{row}</div>}</li>;
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
