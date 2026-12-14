// Speaking page. Edit the words directly below.
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import { Testimonials } from "@/components/site/Testimonials";

export const metadata = { title: "Speaking" };

const talks = [
  { title: "Commitment, care and courage", text: "The three ideas from her TEDx talk, and what they ask of leaders today." },
  { title: "Because someone believed", text: "Leadership, belonging and legacy for Global Majority professionals, drawn from her book and her grandmother's story." },
  { title: "Anti-racist leadership in schools", text: "Moving from statements to everyday practice in curriculum, culture and how incidents are handled." },
];

export default function Page() {
  return (
    <>
      {/* Full-bleed photo hero: the stage is the subject here */}
      <section style={{ position: "relative", minHeight: "clamp(500px, 48vw, 640px)", display: "flex", alignItems: "flex-end", color: "#fff", overflow: "hidden" }}>
        <img src="/images/tedx-camera.jpg" alt="A camera filming the stage at TEDx Bute Street" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%" }} />
        <div aria-hidden="true" className="ax-photo-hero__shade" />
        <div className="container ax-stack" style={{ position: "relative", ["--gap" as string]: "24px", paddingBottom: "clamp(40px, 6vw, 88px)", width: "100%" }}>
          <p className="ax-label" style={{ color: "#d2dee5" }}>Speaking</p>
          <h1 className="ax-h1 ax-h1--light ax-h1--page" style={{ color: "#fff", maxWidth: "13em" }}>Book Rachel to speak <em>at your event.</em></h1>
          <p className="ax-lead" style={{ color: "#e3ebf0" }}>Keynotes, panels and workshops on leadership, belonging and anti-racism, for conferences, staff days and leadership events.</p>
          <div className="ax-actions" style={{ paddingTop: 4 }}>
            <a href="#enquire" className="ax-btn ax-btn--sea">Enquire about a booking</a>
            <a href="#tedx" className="ax-btn ax-btn--ghost" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.5)" }}>Watch the TEDx talk</a>
          </div>
        </div>
      </section>

      <section aria-label="Featured in and spoken at" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="container" style={{ paddingTop: 36, paddingBottom: 36, display: "flex", alignItems: "center", gap: 36, flexWrap: "wrap" }}>
          <p className="ax-small" style={{ flex: "0 0 auto" }}>Featured in and spoken at</p>
          <div className="ax-logos ax-logos--5" style={{ flex: "1 1 520px" }}>
            <img src="/images/logo-tedx-bute-street.png" alt="TEDx Bute Street" />
            <img src="/images/logo-bameed.png" alt="BAMEed Network" />
            <img src="/images/logo-women-in-leadership.png" alt="Women in Leadership Publication" />
            <img src="/images/logo-darpl.png" alt="DARPL" />
            <img src="/images/logo-sage.png" alt="Sage" />
          </div>
        </div>
      </section>

      <section className="ax-section">
        <div className="container ax-split ax-split--top">
          <div className="ax-stack ax-sticky" style={{ ["--gap" as string]: "16px" }}>
            <h2 className="ax-h2">What Rachel <em>speaks about.</em></h2>
            <p className="ax-lead">Every talk is shaped to your audience. These are the themes event organisers ask for most.</p>
            <p className="ax-p">Rachel gives keynotes, chairs or joins panels, runs workshops and leads staff and leadership days. Tell us about your event and we&apos;ll shape the session around it.</p>
          </div>
          <div className="ax-rows">
            {talks.map((t) => (
              <div key={t.title} className="ax-row" style={{ gridTemplateColumns: "minmax(0, 1fr)", gap: 10 }}>
                <div className="ax-row__title">{t.title}</div>
                <p className="ax-p" style={{ fontSize: 16 }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ax-section ax-navy" id="tedx">
        <div className="container ax-split">
          <div className="ax-stack" style={{ ["--gap" as string]: "20px" }}>
            <p className="ax-label">TEDx Bute Street</p>
            <h2 className="ax-h2">Commitment to Care and Courage: The Pathway to Antiracist Leadership</h2>
            <p className="ax-p">Rachel&apos;s path into leadership, and what antiracist leadership asks of educators, parents and community leaders.</p>
          </div>
          <div style={{ borderRadius: 20, overflow: "hidden" }}>
            <YouTubeVideo id="IqGme5480Z0" title="Rachel Clarke at TEDx Bute Street: Commitment to Care and Courage" poster="/images/rachel-tedx-stage.jpg" />
          </div>
        </div>
      </section>

      <Testimonials tag="speaking" label="What organisers say" />

      <section className="ax-section" id="enquire">
        <div className="container ax-split ax-split--top">
          <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
            <h2 className="ax-h2">Tell us about <em>your event.</em></h2>
            <p className="ax-lead">Share the details and we will come back to you about availability and fees.</p>
            <p className="ax-small">We reply within two working days.</p>
          </div>
          <form action="/api/forms/speaking" method="post" className="ax-form ax-card" style={{ display: "grid" }}>
            <label>Name<input name="name" type="text" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Organisation<input name="organisation" type="text" autoComplete="organization" /></label>
            <label>Event date <span className="ax-small" style={{ display: "inline" }}>(optional)</span><input name="event-date" type="date" /></label>
            <label>Expected audience size<input name="expected-audience-size" type="text" /></label>
            <label>Format
              <select name="format" defaultValue="Keynote">
                <option>Keynote</option><option>Panel</option><option>Workshop</option><option>Staff or leadership day</option><option>Not sure yet</option>
              </select>
            </label>
            <label className="full">Tell us about the event<textarea name="tell-us-about-the-event" rows={5} /></label>
            <input type="text" name="company-website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
            <div className="full"><button type="submit" className="ax-btn">Send enquiry</button></div>
          </form>
        </div>
      </section>
    </>
  );
}
