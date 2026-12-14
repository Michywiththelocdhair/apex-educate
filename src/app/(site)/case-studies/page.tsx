// Case studies index. Add a new entry to the list below when a case study page is ready.
import Link from "next/link";
import { ClosingCall } from "@/components/site/ui";

export const metadata = { title: "Case studies" };

const studies = [
  {
    href: "/case-studies/vale-of-glamorgan",
    img: "/images/workshop-full-room.jpg",
    who: "Vale of Glamorgan Council · Schools",
    year: "One school year",
    title: "How 16 Vale of Glamorgan schools built anti-racist cultures from the inside.",
    text: "A year-long action research programme for school leaders, designed with the local authority.",
    stats: [["16", "schools"], ["7", "sessions"], ["100%", "felt equipped to challenge racism"]],
  },
];

export default function Page() {
  return (
    <>
      <section className="bp-hero">
        <div className="container" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "22px", maxWidth: 760 }}>
            <p className="ax-label">Case studies</p>
            <h1 className="ax-h1 ax-h1--page">What changes when leaders do this work <em>properly.</em></h1>
            <p className="ax-lead">Stories from schools, local authorities and organisations Rachel has worked with, and what they did differently afterwards.</p>
          </div>
        </div>
      </section>
      <section className="ax-section">
        <div className="container ax-stack" style={{ ["--gap" as string]: "28px" }}>
          {studies.map((s) => (
            <Link key={s.href} href={s.href} className="csl-card">
              <div className="csl-card__art">
                <img src={s.img} alt="" />
                <span className="csl-card__tag">{s.year}</span>
              </div>
              <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
                <span className="ax-label">{s.who}</span>
                <span className="csl-card__t">{s.title}</span>
                <span className="ax-p">{s.text}</span>
                <div className="csl-card__stats">
                  {s.stats.map(([v, l]) => (
                    <span key={l}><b>{v}</b><small>{l}</small></span>
                  ))}
                </div>
                <span className="csl-card__go">Read the case study <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="ax-mist">
        <ClosingCall title={<>Want your schools to be <em>the next case study?</em></>} text="Book a free 15-minute call to talk about a programme for your school, cluster or local authority." />
      </section>
    </>
  );
}
