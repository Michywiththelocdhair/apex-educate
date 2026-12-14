import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys } from "@/lib/progress";
import { toolkitVersion } from "@/lib/member-data";
import { toolkitStages } from "@/content/toolkits";
import { BackLink, DocRow, NoAccess, IconPlay } from "@/components/members/ui";
import { VersionSwitch } from "@/components/members/VersionSwitch";
import { VideoPlayer } from "@/components/members/VideoPlayer";
import { Survey } from "@/components/members/Survey";

export const metadata = { title: "Inclusive Classroom Toolkit" };

export default async function ToolkitHub() {
  const user = await requireUser("/learning/inclusive-classroom-toolkit");
  if (!(await accessTo(user.id, "toolkit"))) return <NoAccess product="the Inclusive Classroom Toolkit" page="/inclusive-classroom-toolkit" />;
  const [version, done] = await Promise.all([toolkitVersion(user.id), doneKeys(user.id, "toolkit/")]);

  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "36px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink />
          <p className="eyebrow">Toolkit</p>
          <h1 className="h1">Inclusive Classroom Toolkit</h1>
          <span className="tag tag--sand">School licence · lifetime access</span>
        </div>
        <div className="split" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
          <VideoPlayer src={null} title="Introduction video" />
          <div className="stack" style={{ ["--gap" as string]: "18px" }}>
            <p className="eyebrow">Start here</p>
            <p className="lead">Watch the introduction, then work through the four stages in order. Each stage ends with a short feedback form. [Short intro text]</p>
            <VersionSwitch current={version} />
          </div>
        </div>
        <nav aria-label="Stages" className="pills">{toolkitStages.map((s) => <a key={s.id} href={`#${s.id}`} className="pill">{s.title}</a>)}</nav>
        <div className="grid-2" style={{ alignItems: "start" }}>
          {toolkitStages.map((s) => (
            <section key={s.id} id={s.id} className="card">
              <div style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--serif-display)", fontSize: 28, color: "var(--orange)" }}>{s.number}</span>
                <h2 className="h2" style={{ fontSize: "clamp(24px, 2.2vw, 32px)" }}>{s.title}</h2>
              </div>
              <p className="p" style={{ fontSize: 15 }}>{s.intro}</p>
              <div className="doclist">
                {s.docs.map((d) => <DocRow key={d.title} title={d.title} meta={d.meta} file={d.files?.[version]} action={d.video ? "Watch" : "Open"} icon={d.video ? <IconPlay /> : undefined} />)}
              </div>
              <details className="notice" style={{ display: "block" }}>
                <summary style={{ cursor: "pointer" }}>Finished this stage? Tell us how useful it was. It takes 2 minutes.</summary>
                <div style={{ paddingTop: 16 }}>
                  <Survey surveyKey={`toolkit/${s.id}/feedback`} sent={done.has(`toolkit/${s.id}/feedback/sent`)} questions={[{ id: "useful", type: "scale", question: `How useful was "${s.title}"?`, low: "Not useful", high: "Very useful" }, { id: "comment", type: "text", question: "What has helped, and what would you change?", optional: true }]} />
                </div>
              </details>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
