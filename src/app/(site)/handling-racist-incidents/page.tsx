// Handling Racist Incidents Toolkit page. Edit the words directly below.
import Link from "next/link";
import { ParticipantPicker } from "@/components/site/ParticipantPicker";

export const metadata = { title: "Handling Racist Incidents Toolkit" };

// Who the toolkit helps. Each has a picture of a real page from the toolkit.
const groups = [
  { title: "For staff", text: "Response protocols, a training facilitation guide and scripted conversations, so every adult knows what to do and say.", img: "/images/ict-training-notes.jpg", alt: "The cover of the Facilitating Racial Equity training notes" },
  { title: "For pupils", text: "Scripted conversations for the pupils involved, and the “Kind Words Matter” class presentation.", img: "/images/hri-kind-words.jpg", alt: "The Kind Words Matter presentation" },
  { title: "For parents and carers", text: "Guides for talking with families about what happened and what happens next.", img: "/images/hri-scripted-conversations.jpg", alt: "The scripted conversations guide" },
];

const steps = [
  ["Respond", "Stop the harm and make sure everyone involved is safe."],
  ["Talk", "Use the scripted conversations with the pupils, staff and families involved."],
  ["Record", "Write down what happened and what was done, the same way every time."],
  ["Repair", "Rebuild trust and teach, so the same thing doesn't happen again."],
];

const faqs = [
  { q: "How much does it cost?", a: "£495 per participant, per year, plus VAT. Each participant is one member of staff with their own login." },
  { q: "How do we get access after paying?", a: "Each participant gets an email straight away with a link to set their password." },
  { q: "Can we pay by invoice?", a: "Yes. Request an invoice with your school details and access starts once it is paid." },
  { q: "Is this included in the Inclusive Classroom Toolkit?", a: "Yes. The Inclusive Classroom Toolkit includes incident guidance as its fourth stage. Choose this toolkit on its own if incidents are your priority." },
  { q: "We want to train a whole staff team. What should we do?", a: "Get in touch for group rates, or access over more than one year. We'll put together a plan for your school or trust." },
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="bp-hero">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(56px, 7vw, 110px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "26px" }}>
            <p className="ax-label">Toolkit for schools · In English and Welsh</p>
            <h1 className="ax-h1 ax-h1--page">Handling Racist Incidents: <em>a clear, calm way to respond.</em></h1>
            <p className="ax-lead">When racism happens, everyone knows what to do: who acts, what to say, how to repair harm and how to stop it happening again.</p>
            <div className="ax-actions" style={{ paddingTop: 4 }}>
              <a href="#access" className="ax-btn">Get access for your staff</a>
              <Link href="/login" className="ax-link">Already have access? Log in</Link>
            </div>
          </div>
          <div className="hr-hero__art">
            <img className="hr-hero__photo" src="/images/workshop-tables.jpg" alt="School staff working together at a training session" />
            <img className="hr-hero__card" src="/images/hri-structured-conversations.jpg" alt="" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="ax-section">
        <div className="container bp-why">
          <h2 className="ax-h2">Pupils and staff need to know racism <em>will be dealt with.</em></h2>
          <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
            <p className="ax-p">A consistent response protects the safety, trust and dignity of everyone involved, and stops the same harm happening again.</p>
            <p className="ax-p">Documented procedures also let leaders show real accountability, and reduce legal and reputational risk for the school.</p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="ax-section ax-ink">
        <div className="container ax-stack" style={{ ["--gap" as string]: "clamp(28px, 4vw, 48px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "12px", maxWidth: 640 }}>
            <p className="ax-label">After an incident</p>
            <h2 className="ax-h2">The same four steps, <em>every time.</em></h2>
          </div>
          <ol className="ax-timeline hr-steps">
            {steps.map(([t, d], i) => (
              <li key={t}><span className="ax-timeline__num">{String(i + 1).padStart(2, "0")}</span><span className="ax-timeline__title">{t}</span><span className="ax-timeline__text">{d}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* What's included */}
      <section className="ax-section">
        <div className="container ax-stack" style={{ ["--gap" as string]: "clamp(28px, 4vw, 48px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "12px", maxWidth: 640 }}>
            <p className="ax-label">What&apos;s included</p>
            <h2 className="ax-h2">Guidance for <em>everyone involved.</em></h2>
          </div>
          <div className="hr-groups">
            {groups.map((g) => (
              <article key={g.title} className="hr-group">
                <div className="hr-group__art"><img src={g.img} alt={g.alt} /></div>
                <h3 className="tk-stage__t">{g.title}</h3>
                <p className="ax-p">{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Get access */}
      <section className="ax-section ax-mist" id="access">
        <div className="container lca-enrol">
          <div className="ax-stack" style={{ ["--gap" as string]: "12px" }}>
            <h2 className="ax-h2">Get access <em>for your staff.</em></h2>
            <p className="ax-p">Choose how many staff need access. Each person gets their own login for a year. You can also <Link href="/contact?topic=invoice" className="ax-link">request an invoice</Link>, or <Link href="/contact" className="ax-link">ask about group rates</Link>.</p>
          </div>
          <div className="hr-picker">
            <ParticipantPicker pricePence={49500} />
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="ax-section">
        <div className="container ax-split ax-split--faq">
          <h2 className="ax-h2">Good to <em>know.</em></h2>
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
