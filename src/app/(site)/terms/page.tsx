// Converted from the "Terms" design on the canvas. Edit the words directly below.
import Link from "next/link";

export const metadata = { title: "Terms and licence" };

export default function Page() {
  return (
    <>
      <section style={{ background: "#ffffff" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 5.56vw, 80px)", paddingBottom: "clamp(48px, 5.56vw, 80px)" }}>
          <div className="stack-mobile" style={{ display: "flex", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "flex-start" }}>
            <aside style={{ flex: "0 1 240px", position: "sticky", top: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <p className="ax-label">On this page</p>
              <nav aria-label="On this page" style={{ display: "flex", flexDirection: "column", borderBottom: "1px solid rgba(18,19,19,0.11)" }}><a href="#about" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>About these terms</a><a href="#buying" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Buying</a><a href="#licence" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Your licence</a><a href="#renewal" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Access and renewal</a><a href="#cancel" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Cancellations and refunds</a><a href="#yourcontent" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>What you add to the site</a><a href="#ip" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Our content</a><a href="#liability" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Our responsibility to you</a><a href="#law" style={{ padding: "11px 0", fontSize: "15px", color: "#121313", textDecoration: "none", borderTop: "1px solid rgba(18,19,19,0.11)" }}>Law and contact</a></nav>
              <span style={{ fontSize: "13px", color: "#5c615f" }}>Also see:{" "}<Link href="/privacy" style={{ color: "#1c3445" }}>Privacy</Link>{" "}·{" "}<Link href="/cookies" style={{ color: "#1c3445" }}>Cookies</Link></span>
            </aside>
            <div style={{ flex: "1", minWidth: "0", maxWidth: "760px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="ax-label">Legal</p>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Terms and licence</h1>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>The terms for buying and using our online courses, toolkits and resources.</p>
              </div>
              <section id="about" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>About these terms</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>These terms cover buying and using Apex Educate's online courses, toolkits and resources. They are between you and Rachel Clarke, trading as Apex Educate [confirm legal name, and company number if a limited company]. Programmes, consultancy and speaking are covered by a separate agreement.</p>
              </section>
              <section id="buying" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Buying</h2>
                <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", lineHeight: "1.7", color: "#3a3e3c" }}>
                  <li>Prices are shown excluding VAT, which is added at checkout.</li>
                  <li>Card payments are taken at checkout. Invoices are payable within [30] days.</li>
                  <li>Access starts as soon as payment goes through, or when we receive a purchase order for invoiced orders. [Confirm]</li>
                </ul>
              </section>
              <section id="licence" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Your licence</h2>
                <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", lineHeight: "1.7", color: "#3a3e3c" }}>
                  <li><strong>Individual plans</strong>{" "}are for one named person.</li>
                  <li><strong>Team and school plans</strong>{" "}cover the number of people or sites in your plan. Each person gets their own login.</li>
                  <li>Logins cannot be shared. Signing in on a new device signs you out of the old one.</li>
                  <li>You may print and use downloads within your own organisation or school. You may not sell, publish or share them outside it, or upload them to other platforms.</li>
                  <li>Welsh-language versions are covered by the same licence.</li>
                </ul>
              </section>
              <section id="renewal" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Access and renewal</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>Plans last 12 months. They renew automatically at the then-current price unless you cancel before the renewal date. We email you 14 days before each renewal. You can cancel renewal at any time from your account. If a renewal payment fails, we let you know straight away and you keep access for 14 days while you update your payment details. After that, access pauses until payment goes through.</p>
              </section>
              <section id="cancel" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Cancellations and refunds</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>If you buy as a consumer, you normally have 14 days to cancel. Because our courses are digital content, that right ends once you start accessing it, and you agree to this at checkout. [Refund policy for organisations, for example within 14 days if no content has been accessed.] To cancel, email{" "}<a href="mailto:admin@apex-educate.co.uk" style={{ color: "#1c3445" }}>admin@apex-educate.co.uk</a>.</p>
              </section>
              <section id="yourcontent" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>What you add to the site</h2>
                <ul style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", lineHeight: "1.7", color: "#3a3e3c" }}>
                  <li>Your task answers, workbooks and action plans belong to you. You can download them at any time.</li>
                  <li>In cohort discussions, keep pupils, staff and families anonymous, and be respectful. We may remove posts that break these rules.</li>
                  <li>You give us permission to store and display what you add so the site can work.</li>
                </ul>
              </section>
              <section id="ip" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Our content</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>All course videos, documents, tools and designs belong to Apex Educate or are used with permission. Betty Campbell images are used with the family's permission. [Confirm]</p>
              </section>
              <section id="liability" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Our responsibility to you</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>We work hard to keep the site available and accurate, but cannot promise it will never be interrupted. Our resources support your professional judgement; they are not legal advice. Nothing in these terms limits rights you have by law. [Liability cap for organisations]</p>
              </section>
              <section id="law" style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "28px", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.08vw, 30px)", lineHeight: "1.15" }}>Law and contact</h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.75", color: "#3a3e3c" }}>These terms are governed by the law of England and Wales. Questions:{" "}<a href="mailto:admin@apex-educate.co.uk" style={{ color: "#1c3445" }}>admin@apex-educate.co.uk</a>. Last updated: [date].</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
