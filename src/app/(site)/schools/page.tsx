// Schools page. Edit the words directly below.
import Link from "next/link";
import { FeaturedDownload } from "@/components/site/FeaturedDownload";
import { Testimonials } from "@/components/site/Testimonials";
import { BookCall, ClosingCall, OfferRow } from "@/components/site/ui";

export const metadata = { title: "For schools" };

const toolkits = [
  { href: "/inclusive-classroom-toolkit", img: "/images/rachel-presenting-two-screens.jpg", kind: "Curriculum toolkit · English and Welsh", title: "Inclusive Classroom Toolkit", text: "Audits, lesson plans, staff training and incident guidance in four stages.", price: "From £1,300 + VAT per school, lifetime access" },
  { href: "/handling-racist-incidents", img: "/images/workshop-tables.jpg", kind: "Toolkit · English and Welsh", title: "Handling Racist Incidents", text: "Step-by-step guidance and scripted conversations for responding to racism with care and consistency.", price: "£495 + VAT per participant, annual licence" },
  { href: "/betty-campbells-pathway", img: "/images/betty-portrait-painting.jpg", kind: "Interactive classroom resource", title: "Betty Campbell's Pathway", text: "Bring the story of Wales' first Black headteacher into your classroom.", price: "From £295 + VAT a year" },
];

export default function Page() {
  return (
    <>
      <section className="ax-hero-ink">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "28px" }}>
            <p className="ax-label">For schools and educators</p>
            <h1 className="ax-h1 ax-h1--page">Leadership every pupil can <em>see themselves in.</em></h1>
            <p className="ax-lead">Coaching for school leaders, year-long programmes for staff, and classroom resources that build anti-racist practice into everyday teaching.</p>
            <div className="ax-actions" style={{ paddingTop: 6 }}>
              <BookCall sea />
              <a href="#programmes" className="ax-btn ax-btn--ghost">See the programmes</a>
            </div>
          </div>
          <div className="ax-framed" style={{ height: "clamp(340px, 40vw, 560px)", marginRight: 36 }}>
            <img src="/images/rachel-presenting-slide.jpg" alt="Rachel Clarke leading professional learning for school staff" className="ax-img" />
          </div>
        </div>
      </section>

      <section className="ax-section ax-mist">
        <div className="container ax-split">
          <div style={{ height: "clamp(300px, 34vw, 480px)" }}>
            <img src="/images/session-school-leaders.jpg" alt="School leaders in a professional learning session" className="ax-img" loading="lazy" />
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "22px" }}>
            <h2 className="ax-h2">Created by a school leader, <em>for school leaders.</em></h2>
            <p className="ax-p">Rachel has taught in the classroom, led as a deputy headteacher and written Welsh Government-funded anti-racist professional learning. She is the granddaughter of Betty Campbell, Wales&apos; first Black headteacher.</p>
            <p className="ax-p">Everything we make is written for real school timetables, and most of it is available in English and Welsh.</p>
          </div>
        </div>
      </section>

      <section className="ax-section" id="programmes">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <h2 className="ax-h2">Programmes we <em>run with you.</em></h2>
              <p className="ax-lead">Rachel works alongside your leaders and staff over months, so the change lasts.</p>
            </div>
          </div>
          <div className="ax-rows">
            <OfferRow href="/action-research" title="Action Research Programme" meta="Year-long · virtual cohort or in person for a cluster" text="Educators research, plan and act on anti-racism in their own setting, with support at every stage." />
            <OfferRow href="/leadership-development" title="Leadership coaching" meta="One-to-one or senior team" text="Thought partnership for heads and senior teams leading change in their school." />
          </div>
        </div>
      </section>

      <section className="ax-section ax-navy">
        <div className="container ax-stack" style={{ ["--gap" as string]: "clamp(36px, 4vw, 56px)" }}>
          <div className="ax-split ax-split--top">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <p className="ax-label">Case study</p>
              <h2 className="ax-h2">Sixteen Vale of Glamorgan schools, one school year.</h2>
            </div>
            <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
              <p className="ax-p">A bespoke action research programme for the local authority&apos;s leaders, supporting its wider anti-racist work and the Anti-racist Wales Action Plan.</p>
              <Link href="/case-studies/vale-of-glamorgan" className="ax-link" style={{ alignSelf: "flex-start" }}>Read the case study</Link>
            </div>
          </div>
          <div className="ax-stats">
            {[["16", "schools took part"], ["7", "sessions across the year"], ["2", "leaders from each school"], ["100%", "felt equipped to challenge racism"]].map(([v, l]) => (
              <div key={l} className="ax-stat" style={{ borderTopColor: "rgba(168,202,220,0.6)" }}><b style={{ color: "#fff" }}>{v}</b><span style={{ color: "#c3d3dc" }}>{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <h2 className="ax-h2">Resources your staff can <em>start today.</em></h2>
              <p className="ax-lead">Lesson plans, staff training and clear guidance for when racism happens in school, ready for your teachers to use this term. Most are available in English and Welsh.</p>
            </div>
          </div>
          <div className="ax-paths">
            {toolkits.map((t) => (
              <Link key={t.href} href={t.href} className="ax-path">
                <div className="ax-path__img"><img src={t.img} alt="" loading="lazy" /></div>
                <div className="ax-stack" style={{ ["--gap" as string]: "8px" }}>
                  <span className="ax-small">{t.kind}</span>
                  <span className="ax-path__title">{t.title}</span>
                  <span className="ax-p" style={{ fontSize: 16 }}>{t.text}</span>
                  <span className="ax-small" style={{ color: "var(--navy)" }}>{t.price}</span>
                </div>
                <span className="ax-path__go">Start today</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials tag="schools" label="What school leaders say" image="/images/rachel-with-csg-lead.jpg" />

      <section className="ax-section">
        <div className="container">
          <FeaturedDownload heading={<>Start with <em>something free.</em></>} />
        </div>
      </section>

      <div style={{ borderTop: "1px solid var(--line)" }} />
      <ClosingCall title="Not sure where to start?" text="Book a free 15-minute call and we'll help you find the right programme or resource for your school." />
    </>
  );
}
