import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";
import { betty } from "@/content/toolkits";
import { BackLink, NoAccess } from "@/components/members/ui";
import { VideoPlayer } from "@/components/members/VideoPlayer";

export const metadata = { title: "Betty Campbell's Pathway" };

export default async function BettyMember() {
  const user = await requireUser("/learning/betty-campbells-pathway");
  if (!(await accessTo(user.id, "betty"))) return <NoAccess product="Betty Campbell's Pathway" page="/betty-campbells-pathway" />;
  return (
    <div className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
      <div className="stack" style={{ ["--gap" as string]: "40px" }}>
        <div className="stack" style={{ ["--gap" as string]: "14px" }}>
          <BackLink />
          <p className="eyebrow">Classroom resource</p>
          <h1 className="h1">Betty Campbell's Pathway</h1>
        </div>
        <div className="split" style={{ gap: "clamp(24px, 4vw, 40px)" }}>
          <VideoPlayer src={null} title="Start here: an introduction to Betty" poster="/images/video-betty-intro.jpg" />
          <p className="lead">Start here: a short introduction to Betty, and how to use the pathway with your class.</p>
        </div>
        <div className="grid-2">
          <section className="card" style={{ background: "var(--navy)", color: "#fff", borderColor: "var(--navy)" }}>
            <p className="eyebrow eyebrow--light">Interactive pathway</p>
            <h2 className="h2" style={{ color: "#fff" }}>Step into Betty's world.</h2>
            <p className="p" style={{ color: "#d5dee3" }}>Explore the 3D pathway with your class on the board, or let pupils explore on their own devices.</p>
            <div>{betty.pathwayUrl ? <a href={betty.pathwayUrl} className="btn btn--orange" target="_blank" rel="noreferrer">Launch the pathway ↗</a> : <span className="btn btn--light" aria-disabled="true">Pathway link coming soon</span>}</div>
          </section>
          <section className="card">
            <p className="eyebrow">Pupil voice</p>
            <h2 className="h2">Send in your pupils' work.</h2>
            <p className="p">Pupils can respond to Betty's story through writing, artwork, audio or video. Selected entries may be featured in the resource or at an online assembly.</p>
            <div>{betty.entryFormUrl ? <a href={betty.entryFormUrl} className="btn">Submit an entry</a> : <Link href="/contact?topic=betty-entry" className="btn">Submit an entry</Link>}</div>
          </section>
        </div>
        <section className="stack" style={{ ["--gap" as string]: "18px" }}>
          <p className="eyebrow">Gallery</p>
          <h2 className="h2">Betty Campbell in pictures</h2>
          <div className="grid-4">
            {betty.gallery.map((g) => (
              <figure key={g.src} style={{ margin: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} className="photo" style={{ aspectRatio: "4 / 3" }} loading="lazy" />
              </figure>
            ))}
          </div>
          <p className="small" style={{ margin: 0 }}>[Photo credits and permissions]</p>
        </section>
      </div>
    </div>
  );
}
