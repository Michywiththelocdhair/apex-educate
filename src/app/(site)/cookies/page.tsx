// Converted from the "Cookies" design on the canvas. Edit the words directly below.
import Link from "next/link";

import { CookieChoices } from "@/components/site/CookieChoices";

export const metadata = { title: "Cookie notice" };

export default function Page() {
  return (
    <>
      <section style={{ background: "#ffffff" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 5.56vw, 80px)", paddingBottom: "clamp(48px, 5.56vw, 80px)" }}>
          <div className="stack-mobile" style={{ display: "flex", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "flex-start" }}>
            <aside style={{ flex: "0 1 240px", position: "sticky", top: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <p className="ax-label">On this page</p>
              <nav aria-label="On this page" style={{ display: "flex", flexDirection: "column", borderBottom: "1px solid rgba(18,19,19,0.11)" }}><a href="#what" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>What cookies are</a><a href="#choices" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Your choices</a><a href="#list" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Cookies we use</a><a href="#change" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Changing your mind</a></nav>
              <span style={{ fontSize: "13px", color: "#5c615f" }}>Also see:{" "}<Link href="/privacy" style={{ color: "#1c3445" }}>Privacy</Link>{" "}·{" "}<Link href="/terms" style={{ color: "#1c3445" }}>Terms</Link></span>
            </aside>
            <div style={{ flex: "1", minWidth: "0", maxWidth: "760px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="ax-label">Legal</p>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Cookie notice</h1>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>How we use cookies on this website, and how to choose which ones you allow.</p>
              </div>
              <section id="what" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>What cookies are</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>Cookies are small files a website saves in your browser. Some are needed for the site to work. Others are optional, and we only use them if you say yes.</p>
              </section>
              <section id="choices" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Your choices</h2>
                <CookieChoices />
              </section>
              <section id="list" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Cookies we use</h2>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ textAlign: "left", fontWeight: "400", fontSize: "14px", color: "#517083", padding: "10px 14px 10px 0", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>Cookie</th>
                      <th scope="col" style={{ textAlign: "left", fontWeight: "400", fontSize: "14px", color: "#517083", padding: "10px 14px 10px 0", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>Type</th>
                      <th scope="col" style={{ textAlign: "left", fontWeight: "400", fontSize: "14px", color: "#517083", padding: "10px 14px 10px 0", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>What it does</th>
                      <th scope="col" style={{ textAlign: "left", fontWeight: "400", fontSize: "14px", color: "#517083", padding: "10px 14px 10px 0", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>How long</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#121313" }}>[session]</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Necessary</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Keeps you logged in to the member area</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Until you log out</td>
                    </tr>
                    <tr>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#121313" }}>[cookie_consent]</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Necessary</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Remembers your cookie choices</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>12 months</td>
                    </tr>
                    <tr>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#121313" }}>[payment provider]</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Necessary</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Prevents fraud at checkout</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>[duration]</td>
                    </tr>
                    <tr>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#121313" }}>[video provider]</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Video</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Plays course videos</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>[duration]</td>
                    </tr>
                    <tr>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#121313" }}>[analytics]</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Analytics</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>Counts visits and popular pages</td>
                      <td style={{ verticalAlign: "top", padding: "14px 14px 14px 0", borderBottom: "1px solid rgba(18,19,19,0.11)", fontSize: "15px", lineHeight: "1.55", color: "#3a3e3c" }}>[duration]</td>
                    </tr>
                  </tbody>
                </table>
              </section>
              <section id="change" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Changing your mind</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>Use "Cookie settings" at the bottom of any page to change your choices, or clear cookies in your browser settings. Questions:{" "}<a href="mailto:admin@apex-educate.co.uk" style={{ color: "#1c3445" }}>admin@apex-educate.co.uk</a>. Last updated: [date].</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
