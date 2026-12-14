// Newsletter sign-up band, used at the foot of Resources, Blog and Podcast.
export function NewsletterBand({ form, title = "Rachel's writing, in your inbox.", text = "New articles, free resources and dates for upcoming sessions." }: { form: string; title?: string; text?: string }) {
  return (
    <section className="container" style={{ paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
      <div style={{ background: "var(--sea)", borderRadius: 24, padding: "clamp(28px, 4vw, 56px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(24px, 4vw, 56px)", alignItems: "center" }}>
        <div className="ax-stack" style={{ ["--gap" as string]: "12px" }}>
          <h2 className="ax-h2" style={{ fontSize: "clamp(26px, 2.6vw, 38px)" }}>{title}</h2>
          <p className="ax-p" style={{ color: "#2c4a5e" }}>{text}</p>
        </div>
        <form action={`/api/forms/${form}`} method="post" className="ax-stack" style={{ ["--gap" as string]: "10px" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <label className="sr-only" htmlFor={`nl-${form}`}>Email address</label>
            <input id={`nl-${form}`} type="email" required name="nl-email" placeholder="Your email address" style={{ flex: "1 1 220px", minHeight: 52, border: 0, borderRadius: 999, padding: "0 22px", font: "inherit", fontSize: 16 }} />
            <button type="submit" className="ax-btn">Subscribe</button>
          </div>
          <span className="ax-small" style={{ color: "#2c4a5e" }}>Unsubscribe at any time. See our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.</span>
        </form>
      </div>
    </section>
  );
}
