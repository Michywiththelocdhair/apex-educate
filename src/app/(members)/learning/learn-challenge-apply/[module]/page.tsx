import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { doneKeys, savedAnswers } from "@/lib/progress";
import { signedVideoUrl } from "@/lib/bunny";
import { learnChallengeApply as course, targetedChangeTools } from "@/content/learn-challenge-apply";
import { allModules, findModule } from "@/content";
import { DocRow, NoAccess, IconForm } from "@/components/members/ui";
import { CourseContents } from "@/components/members/CourseContents";
import { VideoPlayer } from "@/components/members/VideoPlayer";
import { AutosaveFields } from "@/components/members/AutosaveFields";
import { Quiz } from "@/components/members/Quiz";
import { Survey } from "@/components/members/Survey";
import { DoneToggle } from "@/components/members/DoneToggle";

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }) {
  const m = findModule(course.slug, (await params).module);
  return { title: m ? `${m.title} · ${course.title}` : course.title };
}

const Block = ({ title, eyebrow, children, id }: { title: string; eyebrow?: string; children: React.ReactNode; id?: string }) => (
  <section id={id} className="card" style={{ padding: "clamp(22px, 3vw, 36px)", gap: 18 }}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2 className="h2" style={{ fontSize: "clamp(24px, 2.2vw, 30px)" }}>{title}</h2>
    {children}
  </section>
);

export default async function ModulePage({ params, searchParams }: { params: Promise<{ module: string }>; searchParams: Promise<{ video?: string }> }) {
  const { module: moduleId } = await params;
  const mod = findModule(course.slug, moduleId);
  if (!mod) notFound();
  const user = await requireUser(`/learning/${course.slug}/${moduleId}`);
  if (!(await accessTo(user.id, course.productId))) return <NoAccess product={course.title} page="/learn-challenge-apply" />;

  const key = `${course.slug}/${mod.id}`;
  const path = `/learning/${course.slug}/${mod.id}`;
  const [done, answers] = await Promise.all([doneKeys(user.id, `${course.slug}/`), savedAnswers(user.id, key)]);
  const list = allModules(course);
  const pos = list.findIndex((m) => m.id === mod.id);
  const next = list[pos + 1];
  const videoIndex = Math.min(Number((await searchParams).video ?? 0) || 0, (mod.videos?.length ?? 1) - 1);
  const video = mod.videos?.[videoIndex];
  const scored = mod.kind === "form" && mod.survey;
  const scoredAnswers = scored ? await savedAnswers(user.id, `${key}/survey`) : {};

  return (
    <div className="container" style={{ paddingTop: "clamp(32px, 4vw, 56px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <nav aria-label="Breadcrumb" className="small" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        <Link href="/learning">My Learning</Link><span>/</span><Link href={`/learning/${course.slug}`}>{course.title}</Link><span>/</span><span>{mod.section.title}</span>
      </nav>
      <div className="gcols" style={{ ["--cols" as string]: "minmax(0, 1fr) 300px", gap: 40, alignItems: "start" }}>
        <div className="stack" style={{ ["--gap" as string]: "24px" }}>
          <div className="stack" style={{ ["--gap" as string]: "12px" }}>
            <p className="eyebrow">{mod.section.title} · Module {mod.index + 1} of {mod.section.modules.length}</p>
            <h1 className="h1">{mod.title}</h1>
            {mod.intro && <p className="lead" style={{ maxWidth: 760 }}>{mod.intro}</p>}
          </div>

          {mod.videos && video && (
            <div className="stack" style={{ ["--gap" as string]: "14px" }}>
              <VideoPlayer key={videoIndex} src={video.bunnyId ? signedVideoUrl(video.bunnyId) : null} title={video.title} poster={video.poster} />
              <ol className="grid-3" style={{ listStyle: "none", margin: 0, padding: 0, gap: 12 }}>
                {mod.videos.map((v, i) => {
                  const vKey = `${key}/video-${i}`;
                  return (
                    <li key={i} className="card" style={{ padding: 16, gap: 6, borderColor: i === videoIndex ? "var(--navy)" : undefined }}>
                      <Link href={`${path}?video=${i}`} scroll={false} style={{ color: "var(--ink)", textDecoration: "none", display: "flex", flexDirection: "column", gap: 2 }}>
                        <span className="eyebrow">Video {i + 1}</span>
                        <span style={{ fontSize: 15 }}>{v.title}</span>
                        <span className="small">{i === videoIndex ? "Now playing · " : ""}{v.length}</span>
                      </Link>
                      <DoneToggle itemKey={vKey} done={done.has(vKey)} label="Watched" path={path} />
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {mod.tasks && (
            <Block eyebrow="After the videos" title="Tasks">
              <p className="p">Work through these in your own words. Your answers save as you type, and only you can see them.</p>
              <AutosaveFields itemKey={key} fields={mod.tasks} initial={answers} />
            </Block>
          )}

          {mod.quiz && (
            <Block title="Quiz">
              <p className="p">{mod.quiz.length} questions · retake as often as you like. You see your score straight away, with the right answers explained.</p>
              <Quiz courseSlug={course.slug} moduleId={mod.id} questions={mod.quiz.map(({ id, question, options }) => ({ id, question, options }))} />
            </Block>
          )}

          {mod.kind === "reading" && mod.body && (
            <Block title={mod.title}>
              <div className="prose">{mod.body.map((p, i) => <p key={i}>{p}</p>)}</div>
            </Block>
          )}

          {scored && (
            <Block title="Your answers" eyebrow="Private · saved to your account">
              <Survey surveyKey={`${key}/survey`} questions={mod.survey!} mode="private" initial={scoredAnswers} />
            </Block>
          )}

          {mod.kind === "form" && mod.fields && (
            <Block title={scored ? "Reflection" : "Your answers"} eyebrow={scored ? undefined : "Private · saves as you type"}>
              <AutosaveFields itemKey={key} fields={mod.fields} initial={answers} />
              {mod.id === "action-plan" && <p className="small" style={{ margin: 0 }}>Want a copy? Use your browser's Print button and choose “Save as PDF”.</p>}
            </Block>
          )}

          {mod.kind === "survey" && mod.survey && (
            <Block title={mod.title} eyebrow="Anonymous · goes to the Apex team">
              <Survey surveyKey={key} questions={mod.survey} sent={done.has(`${key}/sent`)} />
            </Block>
          )}

          {mod.kind === "tools" && (
            <Block title="10 tools for targeted change">
              <p className="p">Each tool matches one area of your audit. Start with the areas where your audit scored lowest.</p>
              <div className="grid-2">
                {targetedChangeTools.map((t) => (
                  <div key={t.title} className="card card--cream" style={{ padding: 20, gap: 8 }}>
                    <span className="tag">{t.area}</span>
                    <span style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 16 }}><IconForm />{t.title}</span>
                    <span className="small">Download · coming soon</span>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {mod.documents && (
            <Block title="Prefer paper?">
              <div className="doclist">{mod.documents.map((d) => <DocRow key={d.title} {...d} />)}</div>
            </Block>
          )}

          {mod.feedback && (
            <Block title="How was this module?" eyebrow="Anonymous · goes to the Apex team">
              <Survey surveyKey={`${key}/feedback`} questions={mod.feedback} sent={done.has(`${key}/feedback/sent`)} />
            </Block>
          )}

          <div className="row" style={{ justifyContent: "space-between", paddingTop: 8 }}>
            <DoneToggle asButton itemKey={key} done={done.has(key)} label="Mark module as complete" doneLabel="Module complete" path={path} />
            {next ? <Link href={`/learning/${course.slug}/${next.id}`} className="textlink">Next: {next.title} →</Link> : <Link href={`/learning/${course.slug}`} className="textlink">Back to the course →</Link>}
          </div>
        </div>
        <CourseContents course={course} done={done} current={mod.id} />
      </div>
    </div>
  );
}
