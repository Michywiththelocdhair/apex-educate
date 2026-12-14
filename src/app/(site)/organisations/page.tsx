// Organisations page. Edit the words directly below.
import { contact } from "@/components/site/nav";
import { Testimonials } from "@/components/site/Testimonials";
import { BookCall, ClosingCall, OfferRow } from "@/components/site/ui";

export const metadata = { title: "For organisations" };

export default function Page() {
  return (
    <>
      <section className="container" style={{ paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(56px, 7vw, 104px)" }}>
        <div className="ax-split">
          <div className="ax-stack" style={{ ["--gap" as string]: "28px" }}>
            <p className="ax-label">For organisations</p>
            <h1 className="ax-h1 ax-h1--page">Develop leaders who build <em>fairer workplaces.</em></h1>
            <p className="ax-lead">Coaching, leadership programmes and culture reviews for councils, public bodies and businesses, with anti-racism at the core of every one.</p>
            <div className="ax-actions" style={{ paddingTop: 6 }}>
              <BookCall />
              <a href="#services" className="ax-btn ax-btn--ghost">See how we help</a>
            </div>
          </div>
          <div style={{ height: "clamp(340px, 40vw, 580px)" }}>
            <img src="/images/workshop-reflection.jpg" alt="Leaders reflecting together during a workshop" className="ax-img" />
          </div>
        </div>
      </section>

      {/* The idea, set large: the page's one bold moment */}
      <section className="ax-section ax-sea">
        <div className="container ax-stack" style={{ ["--gap" as string]: "clamp(32px, 4vw, 56px)" }}>
          <p className="ax-label">Our approach</p>
          <p className="ax-statement">
            Who gets stretch work. Whose ideas are heard in meetings. Who is put forward for promotion. <em>Culture is set by everyday leadership decisions.</em>
          </p>
          <div className="ax-cols" style={{ marginTop: 0 }}>
            <p className="ax-p">Those choices shape who progresses in your organisation far more than a one-off training day does.</p>
            <p className="ax-p">We work with your leaders on the decisions themselves, so inclusion shows up in how they manage, sponsor and develop people.</p>
          </div>
        </div>
      </section>

      <section className="ax-section" id="services">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <h2 className="ax-h2">Ways we work with <em>organisations.</em></h2>
              <p className="ax-lead">Start with one, or combine them into a programme.</p>
            </div>
          </div>
          <div className="ax-rows">
            <OfferRow href="/leadership-development" title="Leadership development" meta="Consultations and coaching programmes" text="Thought partnership for leaders who want to lead differently, one-to-one or as a team." />
            <OfferRow href="/learn-challenge-apply" title="Learn, Challenge, Apply" meta="Online course · individual £350 a year, team plans from £1,500 + VAT" text="A self-paced course that helps your organisation recognise systemic racism, assess its impact and act on it." />
            <OfferRow href="/contact" title="Culture and equity reviews" meta="Scoped to your organisation" text="Audits, policy review and a strategy your leaders can act on." />
            <OfferRow href="/speaking" title="Keynotes and facilitation" meta="Conferences, away days and leadership events" text="Rachel speaks and facilitates on leadership, belonging and anti-racism." />
          </div>
        </div>
      </section>

      <section className="ax-section ax-mist">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <h2 className="ax-h2">From first call to <em>lasting change.</em></h2>
            </div>
          </div>
          <ol className="ax-timeline">
            {[
              ["Book a free call", "15 minutes with Rachel to talk through where you are and what you need."],
              ["Get a tailored plan", "A proposal shaped around your people, your setting and your goals."],
              ["Start the work", "Coaching, training or consultancy, with check-ins along the way."],
            ].map(([title, text], i) => (
              <li key={title}>
                <span className="ax-timeline__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ax-timeline__title">{title}</span>
                <span className="ax-timeline__text">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials tag="organisations" label="What clients say" />

      <section className="ax-section">
        <div className="container ax-split">
          <div style={{ background: "var(--navy)", borderRadius: 20, padding: "clamp(36px, 5vw, 72px)", display: "flex", justifyContent: "center" }}>
            <img src="/images/book-cover.jpg" alt="Front cover of Because Someone Believed" style={{ width: "100%", maxWidth: 240, height: "auto", borderRadius: 3, boxShadow: "0 24px 48px rgba(0,0,0,0.35)" }} loading="lazy" />
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <p className="ax-label">For teams</p>
            <h2 className="ax-h2">The <em>Because Someone Believed</em> leadership package.</h2>
            <p className="ax-p">Copies of Rachel&apos;s book for your team, access to the companion app and a facilitated session with Rachel. A good fit for staff networks, leadership cohorts and reading groups.</p>
            <a href={contact.teamBooks} className="ax-link" style={{ alignSelf: "flex-start" }}>Email us about team packages</a>
          </div>
        </div>
      </section>

      <div style={{ borderTop: "1px solid var(--line)" }} />
      <ClosingCall title={<>Ready to talk about the leaders <em>you&apos;re growing?</em></>} text="A free 15-minute call with Rachel to understand where you are and what would help next." />
    </>
  );
}
