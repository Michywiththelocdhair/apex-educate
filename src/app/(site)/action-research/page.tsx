// Action Research Programme page. Edit the words directly below.
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import { ArpApply } from "@/components/site/ArpApply";
import { contact } from "@/components/site/nav";
import Link from "next/link";

export const metadata = { title: "Action Research Programme" };

const stages = [
  ["Foundations of anti-racism", "Key concepts, bias and systemic issues, so everyone starts from a shared understanding."],
  ["Collaborative inquiry", "Research, discussion and reflection with colleagues from other schools."],
  ["Action planning", "Strategies tailored to your own school and community."],
  ["Implementation and support", "Putting your plan into action, with guidance along the way."],
  ["Impact and reflection", "Measuring what changed and planning for lasting change."],
];

// What participants say. The first quote is real. The two marked `sample: true` are
// placeholders: replace them with real quotes (and delete `sample`) before launch.
const quotes = [
  { text: "Having the opportunity to reflect on these issues over a number of sessions has been invaluable… there is still a lot of work to do for us to achieve true equality in Wales.", who: "Programme participant" },
  { text: "The research stage gave our staff the confidence to talk openly about race. We left with a plan we had already started using in school.", who: "Sample quote, to be replaced", sample: true },
  { text: "Working alongside colleagues from other schools changed how I see my own setting. The support between sessions kept us going.", who: "Sample quote, to be replaced", sample: true },
];

export default function Page() {
  return (
    <>
      {/* Hero: sea panel with the key facts as a ticket-style strip */}
      <section className="arp-hero">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(40px, 5vw, 72px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "28px" }}>
            <h1 className="ax-h1 ax-h1--page">Turn anti-racist research into <em>action in your school.</em></h1>
            <p className="ax-lead">The Action Research Programme gives educators the tools to challenge racism and build inclusive communities. Participants research, plan and act in their own settings, with support at every stage.</p>
            <div className="ax-actions" style={{ paddingTop: 6 }}>
              <a href="#apply-virtual" className="ax-btn">Join the virtual programme</a>
              <a href="#apply-bespoke" className="ax-btn ax-btn--ghost">Plan a bespoke programme</a>
            </div>
          </div>
          <div className="ax-framed ax-home-photo" style={{ marginRight: 36 }}>
            <img src="/images/session-action-research.jpg" alt="Rachel leading an Action Research session with teachers" className="ax-img" />
          </div>
        </div>
        <div className="container">
          <dl className="arp-facts">
            <div><dt>Length</dt><dd>One school year</dd></div>
            <div><dt>Where</dt><dd>Online, or in your setting</dd></div>
            <div><dt>Shape</dt><dd>Five stages</dd></div>
            <div><dt>Virtual cohort</dt><dd>£1,300 + VAT</dd></div>
          </dl>
        </div>
      </section>

      {/* The five stages as a path that winds down the page */}
      <section className="ax-section ax-ink">
        <div className="container">
          <div className="ax-stack" style={{ ["--gap" as string]: "16px", maxWidth: 680 }}>
            <h2 className="ax-h2">Five stages, from shared understanding <em>to measured impact.</em></h2>
            <p className="ax-p" style={{ color: "#c3d3dc" }}>The programme blends research with real practice, so participants finish with a plan they have already started to put into action.</p>
          </div>
          <ol className="arp-path">
            {stages.map(([title, text], i) => (
              <li key={title}>
                <span className="arp-path__num">{i + 1}</span>
                <div className="arp-path__card">
                  <span className="arp-path__title">{title}</span>
                  <span className="arp-path__text">{text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ax-section" id="options">
        <div className="container">
          <h2 className="ax-h2" style={{ maxWidth: 720 }}>Join a cohort, or <em>bring it to your setting.</em></h2>
          <div className="arp-options">
            <article className="arp-option arp-option--dark">
              <p className="ax-label">For individual educators</p>
              <h3 className="ax-h3">Virtual programme</h3>
              <p className="ax-p">Join a year-long online cohort of teachers and work through the five stages together, planning action for your own setting.</p>
              <p className="arp-option__meta">Year-long · Online · £1,300 + VAT</p>
              <a href="#apply-virtual" className="ax-btn ax-btn--sea">Join the virtual programme</a>
            </article>
            <article className="arp-option">
              <p className="ax-label">For schools, clusters and local authorities</p>
              <h3 className="ax-h3">Bespoke programme</h3>
              <p className="ax-p">A programme designed around your context and priorities, delivered to your leaders and staff.</p>
              <p className="arp-option__meta">Format and pricing shaped around your setting</p>
              <a href="#apply-bespoke" className="ax-btn">Plan a bespoke programme</a>
            </article>
          </div>
        </div>
      </section>

      <section style={{ background: "#eef4f7" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 520px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="ax-label">Case study</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.64vw, 38px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Vale of Glamorgan: anti-racist professional learning for leaders.</h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>The local authority asked Apex Educate to create a bespoke programme of anti-racist professional learning for its leaders. The programme supported the authority's wider anti-racist work and its part in realising the Anti-racist Wales Action Plan.</p>
                <Link href="/case-studies/vale-of-glamorgan" className="ax-link" style={{ alignSelf: "flex-start" }}>Read the case study</Link>
              </div>
            </div>
            <div style={{ flex: "1 1 440px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <YouTubeVideo id="0lPOIpVQ5nE" title="If They Only Knew, Episode 4: Anti-Racism Work in Schools & The Leadership That Makes It Last" label="Play the episode" height="clamp(220px, 22vw, 320px)" />
                <p className="ax-label">Podcast episode · 21 minutes</p>
                <p style={{ margin: 0, fontFamily: "var(--serif-display)", fontSize: "22px", lineHeight: "1.3" }}>Martine Booker-Southard and headteacher Stuart McDonald, whose school took part in the programme, on leading anti-racism work that lasts.</p>
                <Link href="/podcast" className="ax-link" style={{ alignSelf: "flex-start" }}>All episodes</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ax-section ax-navy">
        <div className="container">
          <p className="ax-label">What participants say</p>
          <div className="arp-quotes">
            {quotes.map((q) => (
              <figure key={q.text} className={q.sample ? "arp-quote arp-quote--sample" : "arp-quote"}>
                <span className="ax-voice-mark" aria-hidden="true">“</span>
                <blockquote>{q.text}</blockquote>
                <figcaption>{q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="ax-section ax-mist">
        <span id="apply-virtual" className="arp-anchor" />
        <span id="apply-bespoke" className="arp-anchor" />
        <div className="container ax-split ax-split--top">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <h2 className="ax-h2">Start your <em>application.</em></h2>
            <p className="ax-p">Choose the virtual cohort to join as an individual teacher, or tell us about your school, cluster or local authority for a bespoke programme.</p>
            <p className="ax-p">After you apply, we&apos;ll send the full programme breakdown, key dates and an invitation to a walk-through session.</p>
          </div>
          <ArpApply />
        </div>
      </section>

      <section className="ax-section">
        <div className="container">
          <div className="ax-cta">
            <h2 className="ax-mega">Not sure which option fits <em>your school?</em></h2>
            <p className="ax-p">Book a free 15-minute call to talk through the virtual programme or a bespoke version for your setting.</p>
            <div className="ax-actions">
              <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-btn">Book a free 15-minute call</a>
              <a href="#apply-virtual" className="ax-link">Start your application</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
