// Vale of Glamorgan case study. Edit the words and numbers directly below.
import Link from "next/link";
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import { contact } from "@/components/site/nav";

export const metadata = {
  title: "Case study: Vale of Glamorgan",
  description: "How school leaders from 16 Vale of Glamorgan schools built anti-racist school cultures through a year-long action research programme with Apex Educate.",
};

const timeline = [
  { month: "Sep", title: "Launch", text: "How racism shows up in society, and what it takes to lead an anti-racist school culture." },
  { month: "Oct", title: "Naming it", text: "Everyday examples of subtle racism, and shared language: non-racist, anti-racist, White privilege." },
  { month: "Dec", title: "Taking stock", text: "Reviewing actions so far, racism's impact on wellbeing, and models for anti-racist policy." },
  { month: "Feb", title: "Micro\u00ADaggressions", text: "What they are, what they do, and how to lead conversations about race with colleagues." },
  { month: "Apr", title: "Environment", text: "Building an anti-racist learning environment and reflecting on progress." },
  { month: "Jun", title: "Into school", text: "Planning how each school carries the learning forward, and preparing presentations." },
  { month: "Jul", title: "Celebration", text: "Each pair shares what changed in their school, and the group celebrates the steps taken." },
];

const quotes = [
  "It's life changing. Our schools will be a better and more inclusive environment as a result of this.",
  "Having the opportunity to reflect on these issues over a number of sessions has been invaluable.",
  "One of the most valuable opportunities for personal and professional life.",
  "Before participating in this course, I wasn't fully aware of the extent of the problem. Although huge progress has been made, there is still a lot of work to do for us to achieve true equality in Wales.",
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="ax-hero-ink">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(40px, 5vw, 80px)", paddingBottom: "clamp(40px, 5vw, 72px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "24px" }}>
            <p className="ax-label">Case study · Vale of Glamorgan</p>
            <h1 className="ax-h1 ax-h1--page">How 16 schools built anti-racist cultures <em>from the inside.</em></h1>
            <p className="ax-lead">A year-long action research programme for school leaders, designed with the local authority and led by Rachel Clarke.</p>
          </div>
          <div className="ax-framed ax-home-photo" style={{ marginRight: 36 }}>
            <img src="/images/workshop-full-room.jpg" alt="School leaders from across the Vale of Glamorgan in a programme session" className="ax-img" />
          </div>
        </div>
        <div className="container">
          <dl className="cs-glance">
            <div><dt>16</dt><dd>schools</dd></div>
            <div><dt>2</dt><dd>leaders from each</dd></div>
            <div><dt>7</dt><dd>sessions in a year</dd></div>
          </dl>
        </div>
      </section>

      {/* The brief */}
      <section className="ax-section">
        <div className="container ax-split">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <p className="ax-label">The brief</p>
            <h2 className="ax-h2">Give leaders the time and space <em>to do this properly.</em></h2>
            <p className="ax-p">As part of its commitment to anti-racism, the Vale of Glamorgan asked Apex Educate to design a bespoke programme of professional learning for its school leaders.</p>
            <p className="ax-p">It had to support the authority&apos;s wider anti-racist work and its part in the Anti-racist Wales Action Plan. Above all, it had to give leaders somewhere to talk honestly, work through real problems together and take change back into their own schools.</p>
          </div>
          <div className="ax-framed" style={{ height: "clamp(280px, 32vw, 440px)", marginRight: 26 }}>
            <img src="/images/rachel-presenting-two-screens.jpg" alt="Rachel Clarke presenting to school leaders" loading="lazy" className="ax-img" />
          </div>
        </div>
      </section>

      {/* The year, as a row of calendar pages */}
      <section className="ax-section ax-mist">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px", maxWidth: 680 }}>
              <p className="ax-label">How it ran</p>
              <h2 className="ax-h2">One school year, <em>seven sessions.</em></h2>
              <p className="ax-p">Each school sent two leaders, so no one carried the work alone. Between sessions, they tried things in school and brought back what happened.</p>
            </div>
            <p className="cs-hint" aria-hidden="true">Scroll through the year →</p>
          </div>
          <ol className="cs-year">
            {timeline.map((s, i) => (
              <li key={s.month}>
                <span className="cs-year__month">{s.month}</span>
                <span className="cs-year__n">Session {i + 1}</span>
                <span className="cs-year__title">{s.title}</span>
                <span className="cs-year__text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Impact: one number, told properly */}
      <section className="ax-section ax-ink">
        <div className="container cs-impact">
          <div className="cs-impact__big">
            <span>100%</span>
            <p>of the leaders who took part</p>
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "22px" }}>
            <p className="ax-label">Impact</p>
            <h2 className="ax-h2">Every leader said <em>it worked.</em></h2>
            <p className="ax-p">When the year ended, every participant said they felt equipped to challenge racism, both personally and professionally.</p>
            <ul className="cs-impact__list">
              <li>They all said they now have an excellent understanding of systemic racism and how to be anti-racist.</li>
              <li>They all found the materials thought-provoking, high quality and essential for self-reflection.</li>
              <li>Each pair went back to school with changes already under way, and shared them at the closing celebration.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="ax-section">
        <div className="container">
          <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
            <p className="ax-label">In their words</p>
            <h2 className="ax-h2">What leaders <em>said.</em></h2>
          </div>
          <div className="cs-words">
            {quotes.map((q, i) => (
              <figure key={i} className={i === 0 ? "cs-word cs-word--lead" : "cs-word"}>
                <span className="ax-voice-mark" aria-hidden="true">“</span>
                <blockquote>{q}</blockquote>
                <figcaption>Programme participant</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* In one school */}
      <section className="ax-section ax-mist">
        <div className="container ax-split">
          <div className="ax-framed" style={{ height: "clamp(260px, 30vw, 420px)", marginRight: 26 }}>
            <img src="/images/rachel-school-display.jpg" alt="Rachel Clarke in front of a pupil artwork display" loading="lazy" className="ax-img" />
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <p className="ax-label">In one school</p>
            <h2 className="ax-h2">Victoria Primary, <em>Penarth.</em></h2>
            <p className="ax-p">Staff deepened their understanding of racism, and a pupil-led group made the school more inclusive. Pupils developed a greater awareness of equality and respect.</p>
            <a href="https://estyn.gov.wales/education-providers/victoria-primary-school/" target="_blank" rel="noopener noreferrer" className="ax-link" style={{ alignSelf: "flex-start" }}>Read Victoria Primary&apos;s Estyn reports ↗</a>
          </div>
        </div>
      </section>

      {/* Podcast */}
      <section className="ax-section">
        <div className="container ax-split">
          <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
            <p className="ax-label">Listen</p>
            <h2 className="ax-h2">Martine Booker-Southard <em>on the programme.</em></h2>
            <p className="ax-p">Martine, an education officer across 40+ Vale of Glamorgan schools, on why she committed to the programme, the moments that shifted something in the leaders, and what lasting change needs.</p>
            <Link href="/podcast" className="ax-link" style={{ alignSelf: "flex-start" }}>All podcast episodes</Link>
          </div>
          <div style={{ borderRadius: 20, overflow: "hidden" }}>
            <YouTubeVideo id="SWeMUcRt5O0" title="If They Only Knew, Episode 3: Action Research, Anti-Racism & The Work That Outlasts the Year" label="Play the episode" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ax-section" id="call" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="ax-cta">
            <h2 className="ax-mega">Bring a programme like this <em>to your schools.</em></h2>
            <p className="ax-p">We design action research programmes for local authorities, trusts and clusters of schools.</p>
            <div className="ax-actions">
              <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-btn">Book a free 15-minute call</a>
              <Link href="/action-research" className="ax-link">About the programme</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
