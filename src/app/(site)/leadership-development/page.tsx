// Leadership development and coaching page. Edit the words directly below.
import { contact } from "@/components/site/nav";

export const metadata = { title: "Leadership development and coaching" };

const topics = [
  ["Anti-racist leadership practice", "Building and embedding equitable leadership."],
  ["Inclusive policies", "Reviewing or developing policies and procedures."],
  ["Leading through change", "Supporting teams through change and challenge."],
  ["Middle leadership", "Growing the capacity of your middle leaders."],
  ["Empathy and accountability", "Leading with both, especially when it is difficult."],
  ["Strategy", "Aligning your strategic goals with anti-racist principles."],
];

const cs = [
  ["Commitment", "Showing up fully and standing by your values, long after the first energy fades."],
  ["Courage", "Having the harder conversations and questioning what has always been done."],
  ["Care", "Slowing down enough to recognise harm, repair it and help people feel seen."],
];

export default function Page() {
  return (
    <>
      {/* Light hero */}
      <section className="ld-hero">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "26px" }}>
            <p className="ax-label">Leadership coaching · Schools and organisations</p>
            <h1 className="ax-h1 ax-h1--page">Lead with <em>commitment, courage and care.</em></h1>
            <p className="ax-lead">Virtual consultations and development programmes for senior and middle leaders who want to strengthen anti-racist, inclusive leadership.</p>
            <div className="ax-actions" style={{ paddingTop: 4 }}>
              <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-btn">Book a consultation</a>
              <a href="#cover" className="ax-link">What sessions cover ↓</a>
            </div>
          </div>
          <div className="ax-framed ax-home-photo" style={{ marginRight: 36 }}>
            <img src="/images/rachel-conference-keynote.jpg" alt="Rachel Clarke giving a keynote at a leadership conference" className="ax-img" style={{ objectPosition: "50% 40%" }} />
          </div>
        </div>
      </section>

      {/* What it is + how it works, in one section */}
      <section className="ax-section">
        <div className="container ld-intro">
          <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
            <h2 className="ax-h2">Thought partnership for leaders who want to <em>lead differently.</em></h2>
            <p className="ax-p">Leading a school or organisation means making decisions that shape culture and belonging, and those decisions often raise complex, uncomfortable questions.</p>
            <p className="ax-p">Consultations give you space to think those questions through, work on real challenges and plan for change that lasts.</p>
          </div>
          <ul className="ld-how">
            <li><span className="ld-how__icon" aria-hidden="true">◎</span><b>Online</b><span>Join from anywhere.</span></li>
            <li><span className="ld-how__icon" aria-hidden="true">↻</span><b>One session or a series</b><span>Book a single reflective session, or a short series on one area of growth. One-to-one or for your team.</span></li>
            <li><span className="ld-how__icon" aria-hidden="true">✎</span><b>Takeaways every time</b><span>Key points and optional reflection tools to continue the work with your team.</span></li>
          </ul>
        </div>
      </section>

      {/* Topics as a board of tiles */}
      <section className="ax-section ax-mist" id="cover">
        <div className="container">
          <div className="ax-stack" style={{ ["--gap" as string]: "14px", maxWidth: 640 }}>
            <p className="ax-label">What sessions cover</p>
            <h2 className="ax-h2">Shaped around <em>the challenges you bring.</em></h2>
          </div>
          <ul className="ld-topics">
            {topics.map(([t, d], i) => (
              <li key={t}>
                <span className="ld-topics__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="ld-topics__t">{t}</span>
                <span className="ld-topics__d">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The three Cs as overlapping circles */}
      <section className="ax-section ax-ink">
        <div className="container ld-cs">
          <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
            <p className="ax-label">The framework</p>
            <h2 className="ax-h2">Built on the three C&apos;s from <em>Rachel&apos;s TEDx talk.</em></h2>
            <p className="ax-p" style={{ color: "#c3d3dc" }}>Rachel argues that meaningful leadership rests on commitment, courage and care. Every consultation is built on the same framework.</p>
            <dl className="ld-cs__list">
              {cs.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
          <div className="ld-venn" aria-hidden="true">
            <span className="ld-venn__c ld-venn__c--1">Commitment</span>
            <span className="ld-venn__c ld-venn__c--2">Courage</span>
            <span className="ld-venn__c ld-venn__c--3">Care</span>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="ax-section ld-quote">
        <figure className="container">
          <span className="ax-voice-mark" aria-hidden="true">“</span>
          <blockquote>The two-part programme has been thought provoking and has given me the confidence to interrupt &apos;banter&apos; and throwaway comments learners make.</blockquote>
          <figcaption>Participant · Staff development programme, Coleg Sir Gâr</figcaption>
        </figure>
      </section>

      <section className="ax-section" id="call" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="ax-cta">
            <h2 className="ax-mega">Ready to explore <em>leadership that lasts?</em></h2>
            <p className="ax-p">Book a virtual consultation, or email Rachel to discuss a tailored programme for your leadership team.</p>
            <div className="ax-actions">
              <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-btn">Book a consultation</a>
              <a href="mailto:rachel@apex-educate.co.uk" className="ax-link">Email Rachel ↗</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
