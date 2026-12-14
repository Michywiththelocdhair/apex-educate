// Inclusive Classroom Toolkit page. Edit the words directly below.
import Link from "next/link";

export const metadata = { title: "Inclusive Classroom Toolkit" };

// The four stages. Each has a picture of a real page from the toolkit (files in public/images).
const stages = [
  {
    n: "01", label: "The curriculum approach", title: "Build the foundations",
    text: "Assess where your school stands and shape conversations that fit your values and curriculum, with a framework for building them into everyday learning.",
    items: ["Concept cartoons to spark discussion", "Parent meeting presentation and walkthrough video", "Curriculum implementation pack: equity audit, mapping grid, progression benchmarks and vocabulary bank"],
    img: "/images/ict-curriculum-resource.jpg", alt: "A page from the toolkit's curriculum resource",
  },
  {
    n: "02", label: "School-wide audits", title: "Find the gaps",
    text: "Review your curriculum, policies and learning environment, from representation in materials to school culture, and get a clear roadmap for progress.",
    items: ["Staff audit tool", "Curriculum audit tool", "Student experience audit tool"],
    img: "/images/ict-teacher-audit.jpg", alt: "The cover of the Teacher Practice Audit",
  },
  {
    n: "03", label: "Lesson plans and resources", title: "Take action in class",
    text: "Ready-to-use lessons on privilege, anti-Islamic hate and environmental justice, so staff can teach difficult topics with confidence.",
    items: ["Lesson plans: Privilege, Anti-Islamic Hate, Environment and Racial Justice", "Slides and class resources for each topic", "Educator guide: Beyond Traditional Narratives"],
    img: "/images/ict-fairness-privilege.jpg", alt: "The Exploring Fairness and Privilege lesson plan",
  },
  {
    n: "04", label: "Handling racist incidents", title: "Respond with care",
    text: "Structured conversation guides for talking with pupils and parents after an incident, plus everything you need to run anti-racism training for staff.",
    items: ["Staff training facilitation guide", "Scripted conversations for staff, pupils and parents", "“Kind Words Matter” pupil presentation"],
    img: "/images/hri-structured-conversations.jpg", alt: "The cover of the structured conversations guide",
  },
];

const sizes = [
  ["One school", "/checkout/toolkit/single"],
  ["Up to 10 schools", "/checkout/toolkit/ten"],
  ["Up to 20 schools", "/checkout/toolkit/twenty"],
];

const faqs = [
  { q: "Who is it for?", a: "Primary and secondary schools that want a practical, whole-school way to build anti-racist education into everyday teaching. Everything is available in English and Welsh." },
  { q: "How much does it cost?", a: "You pay once and keep it for good. £1,300 for one school, £10,000 for up to 10 schools and £18,000 for up to 20 schools. Prices exclude VAT." },
  { q: "Who can use it?", a: "All staff at your school. Trusts and local authorities can roll it out across every school on their licence." },
  { q: "How do we get access?", a: "Choose your option and pay online. You'll get an email straight away with a link to set your password, and your staff can start using it the same day." },
  { q: "Can we pay by invoice?", a: "Yes. Request an invoice with your school details and access starts once it is paid." },
  { q: "Is the Handling Racist Incidents Toolkit included?", a: "Yes. Incident guidance is the fourth stage of this toolkit, so you don't need to buy it separately." },
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="bp-hero">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(56px, 7vw, 110px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "26px" }}>
            <p className="ax-label">For schools · In English and Welsh</p>
            <h1 className="ax-h1 ax-h1--page">The Inclusive Classroom Toolkit: <em>anti-racism, built into every day.</em></h1>
            <p className="ax-lead">Audits, lesson plans, staff training and incident guidance in one place, so your whole school can teach inclusively with confidence.</p>
            <div className="ax-actions" style={{ paddingTop: 4 }}>
              <a href="#access" className="ax-btn">Get access for your school</a>
              <Link href="/login" className="ax-link">Already have access? Log in</Link>
            </div>
          </div>
          <div className="tk-stack" aria-hidden="true">
            <img className="tk-stack__a" src="/images/ict-teacher-audit.jpg" alt="" />
            <img className="tk-stack__b" src="/images/ict-fairness-privilege.jpg" alt="" />
            <img className="tk-stack__c" src="/images/ict-training-notes.jpg" alt="" />
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="container">
        <div className="tk-nums">
          <div><b>4</b><span>stages, from foundations to incidents</span></div>
          <div><b>3</b><span>school-wide audit tools</span></div>
          <div><b>3</b><span>full lesson plans with slides</span></div>
          <div><b>2</b><span>languages: English and Welsh</span></div>
        </div>
      </section>

      {/* Stages */}
      <section className="ax-section">
        <div className="container">
          <div className="ax-stack" style={{ ["--gap" as string]: "12px", maxWidth: 720 }}>
            <p className="ax-label">How it works</p>
            <h2 className="ax-h2">Four stages, from curriculum foundations <em>to handling incidents.</em></h2>
          </div>
          <div className="tk-stages">
            {stages.map((s) => (
              <article key={s.n} className="tk-stage">
                <div className="tk-stage__art"><img src={s.img} alt={s.alt} /></div>
                <div className="ax-stack" style={{ ["--gap" as string]: "14px" }}>
                  <span className="tk-stage__n">{s.n} · {s.label}</span>
                  <h3 className="tk-stage__t">{s.title}</h3>
                  <p className="ax-p">{s.text}</p>
                  <ul className="tk-chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Get access */}
      <section className="ax-section ax-mist" id="access">
        <div className="container lca-enrol">
          <div className="ax-stack" style={{ ["--gap" as string]: "12px" }}>
            <h2 className="ax-h2">Get access <em>for your school.</em></h2>
            <p className="ax-p">Pay once and keep it for good. Every member of staff can use it. Choose an option to get started, or <Link href="/contact?topic=invoice" className="ax-link">request an invoice</Link>.</p>
          </div>
          <div className="bp-sizes">
            {sizes.map(([t, href]) => (
              <Link key={href} href={href} className="bp-size"><span>{t}</span><span aria-hidden="true">→</span></Link>
            ))}
            <Link href="/contact" className="bp-size bp-size--muted"><span>More than 20 schools, or want support alongside it? Get in touch</span><span aria-hidden="true">→</span></Link>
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
