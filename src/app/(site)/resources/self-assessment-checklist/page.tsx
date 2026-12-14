// Converted from the "Download" design on the canvas. Edit the words directly below.
import Link from "next/link";

export const metadata = { title: "Self-assessment checklist" };

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <p className="ax-label">Free download</p>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Anti-racism self-assessment checklist</h1>
                <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>Find out where your school or organisation stands on anti-racism, and what to work on next. Fill in your details to download it straight away. We will email you a copy too.</p>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>
                  <li style={{ display: "flex", gap: "10px", padding: "10px 0", borderTop: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3f6f8a" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span>11 statements across leadership, culture, education and action</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", padding: "10px 0", borderTop: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3f6f8a" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span>A simple score that shows where you stand today</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", padding: "10px 0", borderTop: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3f6f8a" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span>Clear next steps, whatever your starting point</span>
                  </li>
                </ul>
              </div>
            </div>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <img src="/images/checklist-preview.jpg" alt="The Apex Educate anti-racism self-assessment checklist: cover and first page" width={1000} height={841} style={{ width: "100%", height: "auto", borderRadius: "20px", display: "block" }} />
                <form action="/api/forms/download" method="post" style={{ background: "#ffffff", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", padding: "clamp(20px, 2.78vw, 40px)", display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div className="grid-2" style={{ gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="first-name" style={{ fontSize: "14px", color: "#121313" }}>First name</label>
                      <input id="first-name" type="text" placeholder="" name="first-name" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="email" style={{ fontSize: "14px", color: "#121313" }}>Email</label>
                      <input id="email" type="email" required placeholder="" name="email" style={{ width: "100%", boxSizing: "border-box", border: "1px solid rgba(18,19,19,0.22)", borderRadius: "16px", background: "#ffffff", padding: "13px 14px", fontFamily: "inherit", fontSize: "16px", color: "#121313", minHeight: "48px" }} />
                    </div>
                    <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.5", color: "#3a3e3c", gridColumn: "1 / -1" }}>
                      <input type="checkbox" name="newsletter" value="yes" style={{ margin: "3px 0 0", width: "18px", height: "18px", accentColor: "#1c3445" }} />
                      <span>Also send me occasional emails from Apex Educate. Unsubscribe at any time.</span>
                    </label>
                  </div>
                  <button type="submit" className="ax-btn" style={{ alignSelf: "flex-start" }}>Get the checklist</button>
                  <input type="text" name="company-website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5c615f" }}>We will only use your email to send the checklist, and newsletters if you tick the box above. See our <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>privacy policy</a>.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#eef4f7" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="ax-label">What next</p>
              <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Ready to act on <em>your results?</em></h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "20px" }}>
              <Link href="/learn-challenge-apply" style={{ flex: "1", background: "#eef4f7", color: "#121313", textDecoration: "none", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", padding: "36px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", minHeight: "340px" }}>
                <p className="ax-label">Online course</p>
                <span style={{ fontFamily: "var(--serif-display)", fontSize: "28px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Learn, Challenge, Apply</span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4a4f4d" }}>Go from checklist to action plan with a self-paced course for your whole team.</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5c615f" }}>From £350 + VAT a year</span>
                <span style={{ marginTop: "auto", paddingTop: "10px", fontSize: "14px" }}>View the course ↗</span>
              </Link>
              <Link href="/inclusive-classroom-toolkit" style={{ flex: "1", background: "#eef4f7", color: "#121313", textDecoration: "none", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", padding: "36px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", minHeight: "340px" }}>
                <p className="ax-label">For schools</p>
                <span style={{ fontFamily: "var(--serif-display)", fontSize: "28px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Inclusive Classroom Toolkit</span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4a4f4d" }}>Audits, lesson plans and staff training to act on what the checklist shows.</span>
                <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5c615f" }}>From £1,300 + VAT per school</span>
                <span style={{ marginTop: "auto", paddingTop: "10px", fontSize: "14px" }}>View the toolkit ↗</span>
              </Link>
              <a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2RBexjQXO8kgQaAkVIM5C3BAKBGg_K4ZLJnW_zFmH2nbrxmlTs8lNwHwKLxD8Hz-PW4-GwVkui" target="_blank" rel="noopener noreferrer" style={{ flex: "1", background: "#eef4f7", color: "#121313", textDecoration: "none", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", padding: "36px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px", minHeight: "340px" }}>
                <p className="ax-label">Free call</p>
                <span style={{ fontFamily: "var(--serif-display)", fontSize: "28px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Talk it through with Rachel</span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4a4f4d" }}>Not sure what your results mean? Book a free 15-minute call.</span>
                <span style={{ marginTop: "auto", paddingTop: "10px", fontSize: "14px" }}>Book a call ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
