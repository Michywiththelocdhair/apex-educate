// Converted from the "Podcast" design on the canvas. Edit the words directly below.
import { NewsletterBand } from "@/components/site/NewsletterBand";
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import { episodes } from "@/content/podcast";

export const metadata = { title: "If They Only Knew podcast" };

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                <p className="ax-label">Podcast · Leading with care</p>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>If They Only Knew</h1>
                <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>A short-form talk series where real school and workplace scenarios are unpacked with care, honesty and practical insight. Each episode looks at a situation leaders face around race, inclusion and responsibility, with reflection rather than blame.</p>
                <div style={{ display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap" }}><a href="#episodes" className="ax-btn">Watch the latest episode</a><a href="#scenario" className="ax-link" style={{ alignSelf: "flex-start" }}>Submit a scenario ↓</a></div>
              </div>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <YouTubeVideo id={episodes[0].youtubeId} title={`If They Only Knew, Episode ${episodes[0].number}: ${episodes[0].title}`} label={`Play the latest episode`} />
            </div>
          </div>
        </div>
      </section>
      <section id="episodes">
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="ax-label">Episodes</p>
              <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Watch the series</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "clamp(28px, 3.33vw, 48px) 28px" }}>
              {episodes.map((e) => (
                <article key={e.youtubeId} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <YouTubeVideo id={e.youtubeId} title={`If They Only Knew, Episode ${e.number}: ${e.title}`} label={`Play episode ${e.number}`} height="clamp(200px, 18vw, 260px)" />
                  <p className="ax-label">Episode {e.number} · {e.length}</p>
                  <h3 style={{ margin: 0, fontFamily: "var(--serif-display)", fontWeight: 400, fontSize: "24px", lineHeight: 1.2, letterSpacing: "-0.02em" }}>{e.title}</h3>
                  <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "#4a4f4d" }}>{e.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="scenario" style={{ background: "#1c3445" }}>
        <div className="container stack-mobile" style={{ paddingTop: "clamp(48px, 7.78vw, 112px)", paddingBottom: "clamp(48px, 7.78vw, 112px)", color: "#ffffff", display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5vw, 72px)", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="ax-label ax-label--light">Your scenario</p>
            <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em", color: "#ffffff" }}>Have a situation you would like <em>unpacked?</em></h2>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>Share a real situation from your school or workplace. You don&apos;t need to give your name. If we choose it for an episode, we remove every detail that could identify you, your colleagues or your organisation.</p>
          </div>
          <form id="form" action="/api/forms/scenario" method="post" style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px", background: "rgba(255,255,255,0.06)", borderRadius: "8px", padding: "clamp(20px, 2.5vw, 32px)" }}>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "14px", color: "#d5dee3" }}>What happened?</span>
              <textarea name="scenario" required rows={6} placeholder="Describe the situation in your own words. Leave out names." style={{ width: "100%", boxSizing: "border-box", border: "0", borderRadius: "16px", padding: "14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "14px", color: "#d5dee3" }}>Your setting or role (optional)</span>
              <input name="role" placeholder="For example: deputy head, primary school" style={{ width: "100%", boxSizing: "border-box", border: "0", borderRadius: "16px", padding: "14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontSize: "14px", color: "#d5dee3" }}>Email (optional, only if you&apos;d like to hear if we use it)</span>
              <input name="email" type="email" placeholder="you@example.com" style={{ width: "100%", boxSizing: "border-box", border: "0", borderRadius: "16px", padding: "14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
            </label>
            <input type="text" name="company-website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
            <button type="submit" className="ax-btn" style={{ alignSelf: "flex-start" }}>Send my scenario</button>
            <span style={{ fontSize: "13px", color: "#c9d6dd" }}>Sent privately to the Apex Educate team. See our <a href="/privacy" style={{ color: "#c9d6dd" }}>privacy policy</a>.</span>
          </form>
        </div>
      </section>
      <NewsletterBand form="podcast" />
    </>
  );
}
