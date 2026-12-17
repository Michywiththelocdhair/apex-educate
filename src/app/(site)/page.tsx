// Homepage. Words are edited directly below; numbers live in src/content/stats.ts, quotes in src/content/testimonials.ts.
import Link from "next/link";
import { FeaturedDownload } from "@/components/site/FeaturedDownload";
import { Testimonials } from "@/components/site/Testimonials";
import { ClosingCall } from "@/components/site/ui";
import { contact } from "@/components/site/nav";
import { stats } from "@/content/stats";

export const metadata = { title: { absolute: "Apex Educate · Leadership development with anti-racism at its core" } };

const logos = [
  ["logo-wjec.png", "WJEC"], ["logo-estyn.png", "Estyn"], ["logo-cardiff-met.png", "Cardiff Metropolitan University"],
  ["logo-early-years-wales.png", "Early Years Wales"], ["logo-eas.png", "EAS"], ["logo-brent.png", "Brent Council"],
  ["logo-south-wales-pcc.png", "South Wales Police and Crime Commissioner"], ["logo-darpl.png", "DARPL"],
  ["logo-diverse-educator.png", "Diverse Educator"], ["logo-bameed.png", "BAMEed Network"], ["logo-sage.png", "Sage"],
  ["logo-diocese-edmonton.png", "Anglican Diocese of Edmonton"], ["logo-tedx-bute-street.png", "TEDx Bute Street"],
  ["logo-women-in-leadership.png", "Women in Leadership Publication"],
];

const paths = [
  { href: "/schools", img: "/images/rachel-systemic-racism-slide.jpg", title: "For schools", text: "Programmes for leaders and staff, and classroom resources in English and Welsh." },
  { href: "/organisations", img: "/images/event-group-photo.jpg", title: "For organisations", text: "Coaching, leadership programmes and culture reviews for teams outside education." },
  { href: "/speaking", img: "/images/rachel-conference-keynote.jpg", title: "Booking a speaker", text: "Keynotes, panels and workshops on leadership, belonging and anti-racism." },
];

const faqs = [
  { q: "What happens on the free call?", a: "You talk to Rachel for 15 minutes about where your school or organisation is now and what you want to change. Rachel will then suggest the programme, coaching or resource that fits." },
  { q: "Do you only work with schools?", a: "No. Rachel also works with councils, public bodies and businesses, including Brent Council, Sage and the South Wales Police and Crime Commissioner. The programmes are different, but anti-racism sits at the core of all of them." },
  { q: "Are the resources available in Welsh?", a: "Most of our school programmes and toolkits are available in English and Welsh. Ask on your free call if you need a specific resource in Welsh." },
];

export default function Page() {
  return (
    <>
      {/* Hero: deep navy, colour portrait on a sea-glass block, numbers underneath */}
      <section className="ax-hero-ink">
        <div className="container" style={{ paddingTop: "clamp(28px, 4vw, 56px)", paddingBottom: "clamp(48px, 6vw, 72px)" }}>
          <div className="ax-split ax-split--hero">
            <div className="ax-stack" style={{ ["--gap" as string]: "28px" }}>
              <p className="ax-label">Leadership consultancy for schools and organisations</p>
              <h1 className="ax-h1 ax-h1--home">Leadership development with <em>anti&#8209;racism</em> at its core.</h1>
              <p className="ax-lead">Apex Educate helps schools and organisations grow confident, inclusive leaders through coaching, year-long programmes and consultancy, led by Rachel Clarke.</p>
              <div className="ax-actions" style={{ paddingTop: 6 }}>
                <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="ax-btn ax-btn--glow">Book a free call</a>
                <Link href="/speaking#tedx" className="ax-btn ax-btn--ghost">▶&nbsp; Watch the TEDx talk</Link>
              </div>
            </div>
            <div className="ax-framed ax-home-photo" style={{ width: "100%", justifySelf: "end", marginRight: 36 }}>
              <img src="/images/rachel-bw-full-length.jpg" alt="Rachel Clarke, founder of Apex Educate" className="ax-img" style={{ aspectRatio: "4 / 5", height: "auto", objectPosition: "50% 25%" }} />
              <p className="ax-chip-card">Granddaughter of Betty Campbell, Wales&apos; first Black headteacher</p>
            </div>
          </div>
          <div className="ax-stats" style={{ marginTop: "clamp(64px, 7vw, 96px)" }}>
            {stats.map((s) => (
              <div key={s.label} className="ax-stat"><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* Logos */}
      <section aria-label="Clients and partners" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="container" style={{ paddingTop: 44, paddingBottom: 44, display: "flex", flexDirection: "column", gap: 28 }}>
          <p className="ax-label" style={{ justifyContent: "center", color: "#6b7c87" }}>Trusted by schools, organisations and public bodies</p>
          <div className="ax-logos ax-logos--colour">
            {logos.map(([f, alt]) => <img key={f} src={`/images/${f}`} alt={alt} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="ax-section">
        <div className="container">
          <div className="ax-head">
            <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
              <h2 className="ax-h2">Where would you like to <em>start?</em></h2>
              <p className="ax-lead">Choose the one that sounds most like you.</p>
            </div>
          </div>
          <div className="ax-tiles">
            {paths.map((p, n) => (
              <Link key={p.href} href={p.href} className="ax-tile">
                <img src={p.img} alt="" loading="lazy" />
                <div className="ax-tile__body">
                  <span className="ax-tile__n">0{n + 1}</span>
                  <span className="ax-tile__t">{p.title}</span>
                  <span className="ax-tile__d">{p.text}</span>
                  <span className="ax-tile__go">See how we help →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="ax-section ax-sea">
        <div className="container">
          <p className="ax-label" style={{ marginBottom: 22 }}>Our approach</p>
          <h2 className="ax-mega">Anti-racism and leadership, <em>taught as one subject.</em></h2>
          <div className="ax-cols">
            <p className="ax-p">Many organisations run anti-racism training in one room and leadership development in another. Rachel teaches them together, because the everyday decisions leaders make are where racism is either challenged or allowed to continue.</p>
            <div className="ax-stack">
              <p className="ax-p">Who gets stretch work, whose ideas are heard, how an incident is handled on a Tuesday afternoon. The leaders we work with learn to notice those moments and act on them, then take that practice back to their teams.</p>
              <Link href="/about" className="ax-btn" style={{ alignSelf: "flex-start" }}>Read Rachel&apos;s story</Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials image="/images/workshop-room-wide.jpg" />

      {/* Book */}
      <section className="ax-section ax-mist" id="book">
        <div className="container ax-split ax-split--media">
          <div className="ax-book-art">
            <img src="/images/book-cover.jpg" alt="Front cover of Because Someone Believed by Rachel Clarke" />
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "22px" }}>
            <p className="ax-label">The book, out now</p>
            <h2 className="ax-h2">Because Someone <em>Believed</em></h2>
            <p className="ax-lead" style={{ fontWeight: 600, color: "var(--ink-deep)" }}>Leadership, belonging and legacy for Global Majority professionals.</p>
            <p className="ax-p">Drawing on her grandmother&apos;s story and her own career, Rachel shows how to lead authentically, build confidence from evidence and lift others as you rise. Reflective exercises run throughout, with a free companion app to work through them.</p>
            <div className="ax-actions" style={{ paddingTop: 4 }}>
              <a href={contact.amazon} target="_blank" rel="noopener noreferrer" className="ax-btn">Get your copy on Amazon ↗</a>
              <a href={contact.teamBooks} className="ax-btn ax-btn--ghost">Copies for your team</a>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Rachel */}
      <section className="ax-section">
        <div className="container ax-split ax-split--media">
          <div className="ax-framed ax-framed--mist ax-meet__photo">
            <img src="/images/rachel-clarke.jpg" alt="Portrait of Rachel Clarke" className="ax-img" style={{ aspectRatio: "4 / 5", height: "auto", objectPosition: "50% 35%" }} loading="lazy" />
          </div>
          <div className="ax-stack" style={{ ["--gap" as string]: "22px" }}>
            <div className="ax-meet__head">
              <img src="/images/rachel-clarke.jpg" alt="" className="ax-meet__thumb" loading="lazy" />
              <div className="ax-stack" style={{ ["--gap" as string]: "14px" }}>
                <p className="ax-label">Founder</p>
                <h2 className="ax-h2">Meet <em>Rachel Clarke.</em></h2>
              </div>
            </div>
            <p className="ax-p">Rachel is the author of <i>Because Someone Believed</i>, a TEDx speaker and a former deputy headteacher. She works with leaders in schools, councils, public bodies and businesses, including Brent Council, Sage and the South Wales Police and Crime Commissioner, and has led Welsh Government-funded programmes for whole local authorities.</p>
            <p className="ax-p">She is the granddaughter of Betty Campbell, Wales&apos; first Black headteacher, and her work still rests on a simple idea from her grandmother&apos;s classroom:</p>
            <blockquote className="ax-pull">Children do well when the adults around them believe in them.</blockquote>
            <Link href="/about" className="ax-link" style={{ alignSelf: "flex-start" }}>About Rachel →</Link>
          </div>
        </div>
      </section>

      {/* Free resources: the one download we're promoting right now */}
      <section className="ax-section ax-ink">
        <div className="container">
          <FeaturedDownload dark heading={<>Where does your school <em>stand today?</em></>} />
        </div>
      </section>

      {/* FAQ */}
      <section className="ax-section">
        <div className="container ax-split ax-split--top ax-split--faq">
          <div className="ax-stack" style={{ ["--gap" as string]: "16px" }}>
            <h2 className="ax-h2">Questions people <em>ask first.</em></h2>
            <p className="ax-lead">Anything else, ask on a free call or email us.</p>
          </div>
          <div className="ax-faq">
            {faqs.map((f, n) => (
              <details key={f.q} open={n === 0}><summary>{f.q}</summary><div>{f.a}</div></details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCall title={<>Ready to talk about the leaders <em>you&apos;re growing?</em></>} text="Book a free 15-minute call with Rachel. You'll come away knowing what would help next." />
    </>
  );
}
