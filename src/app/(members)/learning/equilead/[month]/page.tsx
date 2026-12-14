import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys, savedAnswers } from "@/lib/progress";
import { months, opensOn } from "@/content/equilead";
import { BackLink, DocRow, NoAccess } from "@/components/members/ui";
import { AutosaveFields } from "@/components/members/AutosaveFields";
import { DoneToggle } from "@/components/members/DoneToggle";

export default async function Workbook({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  const index = months.findIndex((m) => m.id === month);
  if (index < 0) notFound();
  const m = months[index];
  const user = await requireUser(`/learning/equilead/${month}`);
  if (!(await accessTo(user.id, "equilead"))) return <NoAccess product="the EquiLead Programme" page="/equilead" />;
  if (opensOn(index) > new Date()) notFound();
  const key = `equilead/${m.id}`;
  const [done, ...partAnswers] = await Promise.all([doneKeys(user.id, key), ...m.parts.map((_, i) => savedAnswers(user.id, `${key}/part-${i + 1}`))]);

  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)", maxWidth: 900 }}>
      <div className="stack" style={{ ["--gap" as string]: "28px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink href="/learning/equilead">← Your EquiLead year</BackLink>
          <p className="eyebrow">{m.month} workbook</p>
          <h1 className="h1">{m.title}</h1>
          <p className="lead">Work through the four parts. Your answers save as you type and only you can see them.</p>
        </div>
        <div className="card"><div className="doclist"><DocRow title={`${m.month} toolkit`} meta="PDF" file={m.toolkit} action="Download" /></div></div>
        {m.parts.map((p, i) => (
          <section key={p.title} className="card">
            <p className="eyebrow">Part {i + 1} of {m.parts.length}</p>
            <h2 className="h2" style={{ fontSize: "clamp(22px, 2vw, 28px)" }}>{p.title}</h2>
            <AutosaveFields itemKey={`${key}/part-${i + 1}`} fields={p.fields} initial={partAnswers[i]} />
          </section>
        ))}
        <div className="row" style={{ justifyContent: "space-between" }}>
          <DoneToggle asButton itemKey={key} done={done.has(key)} label="Mark workbook as complete" doneLabel="Workbook complete" path={`/learning/equilead/${m.id}`} />
          <Link href="/learning/equilead/discussion" className="textlink">Talk about it with the cohort →</Link>
        </div>
      </div>
    </div>
  );
}
