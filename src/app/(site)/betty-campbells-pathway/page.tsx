// Betty Campbell's Pathway page. Edit the words directly below.
import Link from "next/link";
import { Gallery } from "@/components/site/Gallery";

export const metadata = { title: "Betty Campbell's Pathway" };

const SUBMIT = "https://docs.google.com/forms/d/e/1FAIpQLSe7X_rzGA09vexZp9xXQ53oowLjggVdemtzURBglUcC7g2QLA/viewform?usp=header";

// Photos in the gallery. Add or reorder them here (files go in public/images).
const photos = [
  { src: "/images/betty-portrait.jpg", caption: "Betty Campbell" },
  { src: "/images/betty-mural-gentleness.jpg", caption: "A mural of Betty: Gentleness, Addfwynder" },
  { src: "/images/betty-statue-close.jpg", caption: "Betty's statue in Central Square, Cardiff" },
  { src: "/images/betty-tiger-bay.jpg", caption: "Remembering Betty in Tiger Bay" },
  { src: "/images/betty-smiling.jpg", caption: "Betty Campbell" },
  { src: "/images/betty-statue-unveiling.jpg", caption: "The unveiling of Betty's statue, 2021" },
  { src: "/images/rachel-betty-statue.jpg", caption: "Rachel Clarke with her grandmother's statue" },
  { src: "/images/betty-portrait-banner.jpg", caption: "Betty, pictured on a banner in Cardiff" },
];

const does = [
  ["Meet Betty", "Introduce her life and leadership: who she was, what she achieved and why it still matters."],
  ["Talk about fairness", "Prompts that help pupils discuss identity, representation, equity and belonging."],
  ["Make it everyday", "Build anti-racist practice into ordinary lessons, so it isn't a one-off."],
];

const sizes = [
  ["Up to 150 pupils", "/checkout/betty/small"],
  ["151 to 300 pupils", "/checkout/betty/medium"],
  ["301 to 500 pupils", "/checkout/betty/large"],
];

const faqs = [
  { q: "Who is it for?", a: "Primary and secondary teachers who want to bring Betty Campbell's story, and the conversations it opens up, into their classrooms." },
  { q: "How much does it cost?", a: "It's an annual licence for your whole school: £295 a year for up to 150 pupils, £495 for 151 to 300, and £595 for 301 to 500. Prices exclude VAT." },
  { q: "How do we get access?", a: "Pick your school size and pay online. You'll get an email straight away with a link to set your password, and the resource is ready to use." },
  { q: "Can we pay by invoice?", a: "Yes. Request an invoice with your school details and access starts once it is paid." },
  { q: "Our school has more than 500 pupils. What should we do?", a: "Get in touch and we'll put together a plan for your school, trust or local authority." },
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="bp-hero">
        <div className="container ax-split ax-split--hero" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(56px, 7vw, 110px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "26px" }}>
            <p className="ax-label">Digital classroom resource</p>
            <h1 className="ax-h1 ax-h1--page">Betty Campbell&apos;s Pathway: <em>a learning legacy in your classroom.</em></h1>
            <p className="ax-lead">Bring the story of Wales&apos; first Black headteacher to your pupils, and use it to talk about representation, fairness and belonging.</p>
            <div className="ax-actions" style={{ paddingTop: 4 }}>
              <a href="#access" className="ax-btn">Get access for your school</a>
              <Link href="/login" className="ax-link">Already have access? Log in</Link>
            </div>
          </div>
          <div className="bp-hero__art">
            <img src="/images/betty-portrait-painting.jpg" alt="A large painted portrait of Betty Campbell on the side of a building in Cardiff" />
            <span className="bp-hero__tag">Wales&apos; first Black headteacher</span>
          </div>
        </div>
      </section>

      {/* Why + what it helps you do */}
      <section className="ax-section">
        <div className="container">
          <div className="bp-why">
            <h2 className="ax-h2">Every child should see themselves <em>in the stories we teach.</em></h2>
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <p className="ax-p">Betty Campbell changed what education could look like for the children in her care. Her story belongs in classrooms across Wales and beyond.</p>
              <p className="ax-p">The resource was created by Rachel Clarke, Betty&apos;s granddaughter, to carry that learning legacy forward with honesty and care.</p>
            </div>
          </div>
          <ol className="bp-does">
            {does.map(([t, d], i) => (
              <li key={t}><span className="bp-does__n">{i + 1}</span><span className="bp-does__t">{t}</span><span className="bp-does__d">{d}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* See it */}
      <section className="ax-section ax-ink">
        <div className="container ax-split">
          <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
            <p className="ax-label">See how it works</p>
            <h2 className="ax-h2">A legacy <em>brought to life.</em></h2>
            <p className="ax-p" style={{ color: "#dfe8ee" }}>Pupils follow Betty&apos;s path from Butetown to a statue in Cardiff&apos;s Central Square, through stories, photos and activities you can use straight away. The full timeline is inside the resource.</p>
          </div>
          <div className="bp-video">
            <img src="/images/video-betty-intro.jpg" alt="A look inside Betty Campbell's Pathway" />
            <span className="bp-video__play" aria-hidden="true">▶</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="ax-section">
        <div className="container ax-stack" style={{ ["--gap" as string]: "clamp(24px, 3vw, 40px)" }}>
          <div className="ax-stack" style={{ ["--gap" as string]: "12px", maxWidth: 640 }}>
            <p className="ax-label">Gallery</p>
            <h2 className="ax-h2">Betty&apos;s legacy, <em>all around Cardiff.</em></h2>
          </div>
          <Gallery photos={photos} />
        </div>
      </section>

      {/* Pupil voice */}
      <section className="ax-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="bp-voice">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <p className="ax-label">Share your voice</p>
              <h2 className="ax-h2">Pupils can add their own voice <em>to Betty&apos;s story.</em></h2>
              <p className="ax-p">Send in reflections as writing, artwork, audio or video. Selected entries may be featured on our website, inside the resource, or at an online assembly celebrating Betty&apos;s legacy.</p>
            </div>
            <a href={SUBMIT} target="_blank" rel="noopener noreferrer" className="ax-btn">Submit an entry ↗</a>
          </div>
        </div>
      </section>

      {/* Get access */}
      <section className="ax-section ax-mist" id="access">
        <div className="container lca-enrol">
          <div className="ax-stack" style={{ ["--gap" as string]: "12px" }}>
            <h2 className="ax-h2">Get access <em>for your school.</em></h2>
            <p className="ax-p">One licence covers your whole school for a year. Choose your school size to get started, or <Link href="/contact?topic=invoice" className="ax-link">request an invoice</Link>.</p>
          </div>
          <div className="bp-sizes">
            {sizes.map(([t, href]) => (
              <Link key={href} href={href} className="bp-size"><span>{t}</span><span aria-hidden="true">→</span></Link>
            ))}
            <Link href="/contact" className="bp-size bp-size--muted"><span>More than 500 pupils? Get in touch</span><span aria-hidden="true">→</span></Link>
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
