// Learn, Challenge, Apply course page. Edit the words directly below.
import Link from "next/link";
import { contact } from "@/components/site/nav";

export const metadata = { title: "Learn, Challenge, Apply" };

const pillars = ["Monetisation", "Eradication", "Vilification", "Indoctrination"];

const faqs = [
  { q: "Who is the course for?", a: "Organisations and schools that want to understand systemic racism and act on it. The individual plan suits independent learners, educators and consultants." },
  { q: "How does it work?", a: "It's an online course that you work through at your own pace. Leaders, managers and teams can each use the parts that fit their role." },
  { q: "How much does it cost?", a: "An individual place is £350 a year. Team plans start at £1,500 a year for up to 50 people, rising to £5,000 a year for a whole organisation of 150 or more. All prices exclude VAT." },
  { q: "How do team plans work?", a: "Request an invoice for the plan that fits your team size. Once it is paid, each person gets their own login." },
  { q: "Can we talk it through before buying?", a: "Yes. Book a free call for a walkthrough of the course content or group access. We reply to emails within two working days." },
];

export default function Page() {
  return (
    <>
      {/* Hero: the three words are the page */}
      <section className="lca-hero">
        <div className="container" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <p className="ax-label">Online course for organisations and schools</p>
          <h1 className="lca-hero__title">
            <a href="#learn">Learn,</a> <a href="#challenge"><em>Challenge,</em></a> <a href="#apply">Apply.</a>
          </h1>
          <div className="lca-hero__row">
            <p className="ax-lead">A self-paced course that takes your organisation from understanding systemic racism, to finding where it shows up in your own workplace, to acting on what you find.</p>
            <div className="ax-actions">
              <a href="#enrol" className="ax-btn">Enrol now</a>
              <Link href="/login" className="ax-link">Already enrolled? Log in</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Learn */}
      <section className="ax-section ax-ink" id="learn">
        <div className="container lca-part">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <span className="lca-part__n">01</span>
            <h2 className="ax-h2">Learn: <em>the foundations.</em></h2>
            <p className="ax-p">The first section covers the foundations of racism and white supremacy through four pillars. Each pillar comes with case studies that show how it appears in the workplace, followed by tasks, with a quiz at the end.</p>
            <ul className="lca-pillars">
              {pillars.map((p, i) => <li key={p}><span>{i + 1}</span>{p}</li>)}
            </ul>
            <p className="lca-part__aim"><b>The aim:</b> a clear understanding of racism, white privilege and their effects on organisations.</p>
          </div>
          <div className="lca-part__art lca-part__art--tilt">
            <img src="/images/lca-quiz.jpg" alt="Page from the course: Understanding Racism and White Privilege quiz" loading="lazy" />
            <img src="/images/lca-tasks.jpg" alt="Page from the course: Defensiveness and Indifferent Attitudes tasks" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 2. Challenge */}
      <section className="ax-section ax-mist" id="challenge">
        <div className="container lca-part lca-part--flip">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <span className="lca-part__n">02</span>
            <h2 className="ax-h2">Challenge: <em>look at your own organisation.</em></h2>
            <p className="ax-p">The second section moves from understanding to assessment. Using audits, staff surveys and structured mentoring guidance, you look at how these systems operate where you work.</p>
            <ul className="lca-checks">
              <li>Assess how ready your leaders and teams are</li>
              <li>Run audits and staff surveys</li>
              <li>Read the results to find your priority areas</li>
              <li>Set up mentoring for long-term change</li>
            </ul>
          </div>
          <div className="lca-part__art lca-part__art--tilt">
            <img src="/images/lca-survey.jpg" alt="Cover of the Cultural Competency and Anti-Racist Leadership Survey from the course" loading="lazy" />
            <img src="/images/lca-audit-scoring.jpg" alt="Page from the course: scoring of the audit" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 3. Apply */}
      <section className="ax-section ax-sea" id="apply">
        <div className="container lca-part">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <span className="lca-part__n">03</span>
            <h2 className="ax-h2">Apply: <em>turn findings into action.</em></h2>
            <p className="ax-p">The final section is about doing the work. You build an action plan from your audit findings and carry it out, step by step.</p>
            <ol className="lca-steps">
              <li>Build and carry out action plans based on your audit</li>
              <li>Put equity-focused policies in place</li>
              <li>Set up structures that keep leaders accountable</li>
              <li>Grow an inclusive, anti-racist culture across the organisation</li>
            </ol>
          </div>
          <div className="lca-part__art">
            <img src="/images/lca-action-plan.jpg" alt="Page from the course: Organisational Strategic Implementation Action Plan" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Enrol: short and simple */}
      <section className="ax-section" id="enrol">
        <div className="container">
          <div className="lca-enrol">
            <div className="ax-stack" style={{ ["--gap" as string]: "12px" }}>
              <h2 className="ax-h2">Start the course <em>on your own or as a team.</em></h2>
              <p className="ax-p">Enrol online for instant access, or request an invoice and every person in your team gets their own login.</p>
            </div>
            <div className="lca-enrol__ways">
              <Link href="/checkout/lca/individual" className="lca-way">
                <span className="lca-way__t">Just me</span>
                <span className="lca-way__d">Pay online and start straight away</span>
                <span className="lca-way__go">Enrol now →</span>
              </Link>
              <Link href="/contact?topic=invoice" className="lca-way lca-way--dark">
                <span className="lca-way__t">My team or organisation</span>
                <span className="lca-way__d">We&apos;ll send an invoice for your team size</span>
                <span className="lca-way__go">Request an invoice →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="ax-section" style={{ paddingTop: 0 }}>
        <div className="container ax-split ax-split--faq">
          <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
            <h2 className="ax-h2">Before you <em>enrol.</em></h2>
            <p className="ax-p">Can&apos;t see your question? <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-link">Book a free call</a></p>
          </div>
          <div className="ax-faq">
            {faqs.map((f, n) => (
              <details key={f.q} open={n === 0}><summary>{f.q}</summary><div>{f.a}</div></details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
