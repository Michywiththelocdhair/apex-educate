// Converted from the "Contact" design on the canvas. Edit the words directly below.

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 440px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <p className="ax-label">Contact</p>
                  <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Get in <em>touch.</em></h1>
                  <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>Book a free 15-minute call with Rachel, or send a message and we will reply within two working days.</p>
                </div>
                <div style={{ background: "#1c3445", color: "#ffffff", borderRadius: "16px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <p className="ax-label ax-label--light">Quickest</p>
                  <span style={{ fontFamily: "var(--serif-display)", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.2" }}>Book a free 15-minute call</span>
                  <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>Pick a time in Rachel's calendar to talk through what you need. No preparation needed.</p>
                  <div><a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2RBexjQXO8kgQaAkVIM5C3BAKBGg_K4ZLJnW_zFmH2nbrxmlTs8lNwHwKLxD8Hz-PW4-GwVkui" target="_blank" rel="noopener noreferrer" className="ax-btn">Choose a time</a></div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <p className="ax-label">Email us directly</p>
                  <div style={{ borderBottom: "1px solid rgba(18,19,19,0.11)" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)" }}><span style={{ fontSize: "14px", color: "#5c615f" }}>Working with Rachel, speaking and programmes</span><a href="mailto:rachel@apex-educate.co.uk" style={{ fontSize: "19px", color: "#121313" }}>rachel@apex-educate.co.uk</a></div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)" }}><span style={{ fontSize: "14px", color: "#5c615f" }}>Invoices, orders and help logging in</span><a href="mailto:admin@apex-educate.co.uk" style={{ fontSize: "19px", color: "#121313" }}>admin@apex-educate.co.uk</a></div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ flex: "1 1 560px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="ax-label">Or send a message</p>
                <form action="/api/forms/contact" method="post" style={{ background: "#ffffff", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", padding: "clamp(20px, 2.78vw, 40px)", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div className="grid-2" style={{ gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="first-name" style={{ fontSize: "14px", color: "#121313" }}>First name</label>
                      <input id="first-name" type="text" placeholder="" name="first-name" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="last-name" style={{ fontSize: "14px", color: "#121313" }}>Last name</label>
                      <input id="last-name" type="text" placeholder="" name="last-name" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="email" style={{ fontSize: "14px", color: "#121313" }}>Email</label>
                      <input id="email" type="email" placeholder="" name="email" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="school-or-organisation" style={{ fontSize: "14px", color: "#121313" }}>School or organisation{" "}<span style={{ color: "#5c615f" }}>(optional)</span></label>
                      <input id="school-or-organisation" type="text" placeholder="" name="school-or-organisation" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", gridColumn: "1 / -1" }}>
                      <label htmlFor="what-is-it-about" style={{ fontSize: "14px" }}>What is it about?</label>
                      <select id="what-is-it-about" name="what-is-it-about" style={{ width: "100%", boxSizing: "border-box", minHeight: "48px", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "12px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313" }}>
                        <option>Leadership development or coaching</option>
                        <option>A programme for my school</option>
                        <option>Toolkits and courses</option>
                        <option>Booking Rachel to speak</option>
                        <option>The book or team package</option>
                        <option>Something else</option>
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", gridColumn: "1 / -1" }}>
                      <label htmlFor="message" style={{ fontSize: "14px", color: "#121313" }}>Message</label>
                      <textarea id="message" rows={4} placeholder="" name="message" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", resize: "vertical" }}></textarea>
                    </div>
                  </div>
                  <button type="submit" className="ax-btn" style={{ alignSelf: "flex-start" }}>Send message</button>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5c615f" }}>We use your details only to reply to you. See our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
