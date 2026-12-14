import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys } from "@/lib/progress";
import { signedVideoUrl } from "@/lib/bunny";
import { learnChallengeApply as course } from "@/content/learn-challenge-apply";
import { allModules } from "@/content";
import { BackLink, DocRow, NoAccess, Progress, StatusIcon, IconPlay } from "@/components/members/ui";
import { DoneToggle } from "@/components/members/DoneToggle";
import { VideoPlayer } from "@/components/members/VideoPlayer";

export const metadata = { title: "Learn, Challenge, Apply" };

export default async function CoursePage() {
  const user = await requireUser("/learning/learn-challenge-apply");
  if (!(await accessTo(user.id, course.productId))) return <NoAccess product={course.title} page="/learn-challenge-apply" />;
  const done = await doneKeys(user.id, `${course.slug}/`);
  const modules = allModules(course);
  const finished = modules.filter((m) => done.has(`${course.slug}/${m.id}`)).length;
  const next = modules.find((m) => !done.has(`${course.slug}/${m.id}`));
  const path = `/learning/${course.slug}`;

  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "40px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink />
          <p className="eyebrow">{course.kind}</p>
          <h1 className="h1">{course.title}</h1>
          <p className="lead" style={{ maxWidth: 760 }}>{course.intro}</p>
          <Progress value={Math.round((finished / modules.length) * 100)} label={`${finished} of ${modules.length} steps complete`} />
          {next && <div><Link href={`${path}/${next.id}`} className="btn btn--orange">Continue: {next.title}</Link></div>}
        </div>

        <div className="notice" style={{ maxWidth: 760 }}>
          <span><strong style={{ fontWeight: 600 }}>Your answers are private.</strong> Tasks, quizzes and audits are saved to your account. Only you can see them. Surveys marked “goes to the Apex team” are shared with us without your name.</span>
        </div>

        {course.sections.map((s) => {
          const sDone = s.modules.filter((m) => done.has(`${course.slug}/${m.id}`)).length;
          return (
            <section key={s.id} id={s.id} className="card" style={{ padding: "clamp(22px, 3vw, 40px)", gap: 20 }}>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--serif-display)", fontSize: 28, color: "var(--orange)" }}>{s.number}</span>
                  <h2 className="h2">{s.title}</h2>
                </div>
                <span className="small">{sDone} of {s.modules.length} complete</span>
              </div>
              <p className="p" style={{ maxWidth: 760 }}>{s.summary}</p>
              <div className="grid-2" style={{ alignItems: "start" }}>
                <div className="stack" style={{ ["--gap" as string]: "10px" }}>
                  <VideoPlayer src={s.intro.bunnyId ? signedVideoUrl(s.intro.bunnyId) : null} title={s.intro.title} poster={s.intro.poster} />
                  <DoneToggle itemKey={`${course.slug}/${s.id}/intro`} done={done.has(`${course.slug}/${s.id}/intro`)} label="I've watched this" path={path} />
                </div>
                <div className="doclist"><DocRow title={s.guidance.title} meta={s.guidance.meta} file={s.guidance.file} /></div>
              </div>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid var(--line)" }}>
                {s.modules.map((m) => {
                  const state = done.has(`${course.slug}/${m.id}`) ? "done" : next?.id === m.id ? "now" : "todo";
                  return (
                    <li key={m.id}>
                      <Link href={`${path}/${m.id}`} style={{ display: "grid", gridTemplateColumns: "22px minmax(0, 1fr) auto", gap: 14, alignItems: "center", padding: "16px 0", borderTop: "1px solid var(--line)", color: "var(--ink)", textDecoration: "none" }}>
                        <StatusIcon state={state} />
                        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 17 }}>{m.title}</span><span className="small">{state === "now" ? "Up next · " : ""}{m.subtitle}</span></span>
                        <span aria-hidden="true" style={{ fontSize: 20 }}>›</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
              <div style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--muted)", fontSize: 15 }}>
                <IconPlay />
                <span>{s.wrapUp.title}</span>
              </div>
              <div style={{ maxWidth: 560 }}><VideoPlayer src={s.wrapUp.bunnyId ? signedVideoUrl(s.wrapUp.bunnyId) : null} title={s.wrapUp.title} poster={s.wrapUp.poster} /></div>
            </section>
          );
        })}

        <section className="card" style={{ padding: "clamp(22px, 3vw, 40px)" }}>
          <div className="row" style={{ justifyContent: "space-between" }}><h2 className="h2">Bonus</h2><span className="small">{course.bonus.length} resources</span></div>
          <p className="p">Extra reading to go deeper, whenever you like.</p>
          <div className="doclist">{course.bonus.map((d) => <DocRow key={d.title} title={d.title} meta={d.meta} file={d.file} />)}</div>
        </section>
      </div>
    </div>
  );
}
