import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys } from "@/lib/progress";
import { toolkitVersion } from "@/lib/member-data";
import { hriStandard, hriGems } from "@/content/toolkits";
import { BackLink, DocRow, NoAccess, Progress, StatusIcon, IconPlay } from "@/components/members/ui";
import { VersionSwitch } from "@/components/members/VersionSwitch";
import { VideoPlayer } from "@/components/members/VideoPlayer";
import { DoneToggle } from "@/components/members/DoneToggle";
import { Survey } from "@/components/members/Survey";

export const metadata = { title: "Handling Racist Incidents" };
const PATH = "/learning/handling-racist-incidents";

export default async function HriPage() {
  const user = await requireUser(PATH);
  const licence = await accessTo(user.id, "hri");
  if (!licence) return <NoAccess product="the Handling Racist Incidents Toolkit" page="/handling-racist-incidents" />;
  const [version, done] = await Promise.all([toolkitVersion(user.id), doneKeys(user.id, "hri/")]);
  const sixParts = licence.edition === "gems" || licence.edition === "standalone";
  const college = licence.edition === "college";
  const editionLabel = licence.edition === "gems" ? "GEMS edition" : licence.edition === "standalone" ? "Standalone edition" : college ? "College edition" : "Standard edition, in English and Welsh";
  const swap = (t: string) => (college ? t.replace(/pupils/g, "students").replace(/Pupils/g, "Students") : t);

  const header = (
    <div className="stack" style={{ ["--gap" as string]: "14px" }}>
      <BackLink />
      <p className="eyebrow">Toolkit</p>
      <h1 className="h1">Handling Racist Incidents</h1>
      <span className="tag tag--sand">{editionLabel}</span>
    </div>
  );

  if (!sixParts) {
    return (
      <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
        <div className="stack" style={{ ["--gap" as string]: "36px" }}>
          {header}
          <nav aria-label="On this page" className="pills">{hriStandard.map((s) => <a key={s.id} href={`#${s.id}`} className="pill">{swap(s.title)}</a>)}<a href="#feedback" className="pill">Your feedback</a></nav>
          <div className="split" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
            <VideoPlayer src={null} title="Introduction video" />
            <div className="stack" style={{ ["--gap" as string]: "18px" }}>
              <p className="eyebrow">Start here</p>
              <p className="lead">Watch the introduction, then use the section for the people involved in an incident. [Short intro text]</p>
              <VersionSwitch current={version} />
            </div>
          </div>
          <div className="grid-3" style={{ alignItems: "start" }}>
            {hriStandard.map((s) => (
              <section key={s.id} id={s.id} className="card">
                <h2 className="h2" style={{ fontSize: 30 }}>{swap(s.title)}</h2>
                <p className="p" style={{ fontSize: 15 }}>{swap(s.intro)}</p>
                <div className="doclist">{s.docs.map((d) => <DocRow key={d.title} title={swap(d.title)} meta={d.meta} file={d.files?.[version]} />)}</div>
              </section>
            ))}
          </div>
          <section id="feedback" className="card" style={{ maxWidth: 760 }}>
            <h2 className="h2" style={{ fontSize: 30 }}>Your feedback</h2>
            <Survey surveyKey="hri/feedback" sent={done.has("hri/feedback/sent")} submitLabel="Send feedback" questions={[{ id: "useful", type: "scale", question: "How useful has the toolkit been?", low: "Not useful", high: "Very useful" }, { id: "comment", type: "text", question: "What has helped, and what would you change?", optional: true }]} />
          </section>
        </div>
      </div>
    );
  }

  const finished = hriGems.filter((p) => done.has(`hri/${p.id}`)).length;
  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "40px" }}>
        {header}
        <div className="split" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
          <VideoPlayer src={null} title="Introduction video" />
          <div className="stack" style={{ ["--gap" as string]: "18px" }}>
            <p className="eyebrow">Start here</p>
            <p className="lead">Six short parts, in order. Each has a video or guide, and you can mark it done as you go. [Short intro text]</p>
            <Progress value={Math.round((finished / hriGems.length) * 100)} label={`${finished} of ${hriGems.length} parts done`} />
          </div>
        </div>
        <div className="gcols" style={{ ["--cols" as string]: "300px minmax(0, 1fr)", gap: 40, alignItems: "start" }}>
          <nav aria-label="Parts" className="stack" style={{ ["--gap" as string]: "4px", position: "sticky", top: 24 }}>
            {hriGems.map((p) => (
              <a key={p.id} href={`#${p.id}`} style={{ display: "flex", gap: 12, alignItems: "center", minHeight: 44, padding: "6px 12px", borderRadius: 6, textDecoration: "none", color: "var(--ink)", fontSize: 15 }}>
                <StatusIcon state={done.has(`hri/${p.id}`) ? "done" : "todo"} /><span>{p.title}</span>
              </a>
            ))}
            <a href="#join" style={{ display: "flex", gap: 12, alignItems: "center", minHeight: 44, padding: "6px 12px", textDecoration: "none", color: "var(--ink)", fontSize: 15 }}>💬 <span>Join the conversation</span></a>
          </nav>
          <div className="stack" style={{ ["--gap" as string]: "20px" }}>
            {hriGems.map((p, i) => (
              <section key={p.id} id={p.id} className="card" style={{ gap: 14 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}><StatusIcon state={done.has(`hri/${p.id}`) ? "done" : "todo"} /><span className="eyebrow">Part {i + 1} of {hriGems.length}</span></div>
                <h2 className="h2" style={{ fontSize: "clamp(22px, 2vw, 28px)" }}>{p.title}</h2>
                <p className="p" style={{ fontSize: 15 }}>{p.intro}</p>
                <div className="doclist">{p.docs.map((d) => <DocRow key={d.title} title={d.title} meta={d.meta} file={d.files?.[version]} action={d.video ? "Watch" : "Open"} icon={d.video ? <IconPlay /> : undefined} />)}</div>
                <DoneToggle itemKey={`hri/${p.id}`} done={done.has(`hri/${p.id}`)} path={PATH} />
              </section>
            ))}
            {licence.edition === "gems" && (
              <section id="join" className="card">
                <p className="eyebrow">Join the conversation</p>
                <h2 className="h2" style={{ fontSize: "clamp(22px, 2vw, 28px)" }}>Talk it through with other GEMS staff</h2>
                <p className="p" style={{ fontSize: 15 }}>Share what has worked, ask questions and see how other schools in the group are responding. Only GEMS staff can see this space.</p>
                <div><Link href={`${PATH}/discussion`} className="btn">Go to the discussion</Link></div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
