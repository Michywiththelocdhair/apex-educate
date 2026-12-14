// Converted from the "Waitlist" design on the canvas. Edit the words directly below.
import Link from "next/link";

export const metadata = { title: "Join the waiting list" };

export default function Page() {
  return (
    <>
      <section style={{ background: "#eef4f7" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.11vw, 88px)", paddingBottom: "clamp(48px, 6.11vw, 88px)" }}>
          <div className="gcols" style={{ "--cols": "minmax(0, 1fr) minmax(0, 1.1fr)", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p className="ax-label">Coming soon · For schools</p>
              <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>[New curriculum resource]</h1>
              <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>[One or two lines on what the resource is and who it is for.] Join the waiting list and we'll tell you first when it opens, with an early-access price.</p>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                <li style={{ display: "flex", gap: "10px", fontSize: "16px", lineHeight: "1.5" }}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c3445" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>Be first to hear when it opens</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "16px", lineHeight: "1.5" }}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c3445" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>Early-access price for waiting list schools</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "16px", lineHeight: "1.5" }}>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c3445" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span>No payment now, no obligation</span>
                </li>
              </ul>
              <div role="status" style={{ display: "flex", gap: "12px", alignItems: "flex-start", background: "#eaf0f1", borderRadius: "16px", padding: "16px 18px" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c3445" strokeWidth="2" style={{ flex: "0 0 16px", marginTop: "3px" }}>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span style={{ fontSize: "15px", lineHeight: "1.6" }}><strong>You're on the list.</strong>{" "}We'll email you as soon as it opens. [Shown after sending]</span>
              </div>
            </div>
            <div style={{ background: "#ffffff", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "8px", padding: "clamp(20px, 2.78vw, 40px)", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Join the waiting list</h2>
                <div className="gcols" style={{ "--cols": "1fr 1fr", gap: "18px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                    <label htmlFor="wl-name" style={{ fontSize: "15px" }}>Your name</label>
                    <input id="wl-name" type="text" placeholder="" name="wl-name" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid rgba(18,19,19,0.28)", borderRadius: "16px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                    <label htmlFor="wl-email" style={{ fontSize: "15px" }}>Email</label>
                    <input id="wl-email" type="email" placeholder="" name="wl-email" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid rgba(18,19,19,0.28)", borderRadius: "16px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  <label htmlFor="wl-school" style={{ fontSize: "15px" }}>School or organisation</label>
                  <input id="wl-school" type="text" placeholder="" name="wl-school" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid rgba(18,19,19,0.28)", borderRadius: "16px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  <label htmlFor="wl-role" style={{ fontSize: "15px" }}>Your role</label>
                  <select id="wl-role" name="wl-role" style={{ minHeight: "48px", boxSizing: "border-box", width: "100%", padding: "0 14px", border: "1px solid rgba(18,19,19,0.28)", borderRadius: "16px", fontFamily: "inherit", fontSize: "16px", color: "#121313", background: "#ffffff" }}>
                    <option>Choose one</option>
                    <option>Headteacher or senior leader</option>
                    <option>Teacher</option>
                    <option>Governor</option>
                    <option>Local authority or trust</option>
                    <option>Other</option>
                  </select>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="wl-why" style={{ fontSize: "15px", lineHeight: "1.5" }}>Why are you interested? (optional)</label>
                  <textarea id="wl-why" rows={4} placeholder="" name="wl-why" style={{ boxSizing: "border-box", width: "100%", padding: "12px 14px", border: "1px solid rgba(18,19,19,0.28)", borderRadius: "16px", fontFamily: "inherit", fontSize: "16px", lineHeight: "1.6", color: "#121313", background: "#ffffff", resize: "vertical" }}></textarea>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <input id="wl-news" type="checkbox" name="wl-news" style={{ width: "20px", height: "20px", margin: "2px 0 0", accentColor: "#1c3445", flex: "0 0 auto" }} />
                  <label htmlFor="wl-news" style={{ fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Send me occasional news from Apex Educate. You can unsubscribe at any time.</label>
                </div>
                <div>
                  <button type="button" className="ax-btn">Join the waiting list</button>
                </div>
                <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.7", color: "#5c615f" }}>We'll only use your details to tell you when the resource opens. See our{" "}<Link href="/privacy">privacy notice</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
