// Converted from the "ThankYou" design on the canvas. Edit the words directly below.
import Link from "next/link";

export const metadata = { title: "Thank you" };

export default async function Page({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const { form } = await searchParams;
  if (form === "scenario") return <ScenarioThanks />;
  if (form === "download") return <ChecklistThanks />;
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 7.78vw, 112px)", paddingBottom: "clamp(48px, 7.78vw, 112px)" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <span aria-hidden="true" style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#eaf0f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1c3445" strokeWidth="2">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <p className="ax-label">Message sent</p>
              <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Thank you. We have got your message.</h1>
              <ol style={{ margin: "8px 0 0", padding: "0", listStyle: "none", borderBottom: "1px solid rgba(18,19,19,0.11)" }}>
                <li style={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: "12px", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                  <span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1", color: "#517083" }}>1</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "17px" }}>Check your inbox</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5c615f" }}>We have sent a confirmation to the email address you gave us.</span></span>
                </li>
                <li style={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: "12px", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                  <span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1", color: "#517083" }}>2</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "17px" }}>We will reply</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5c615f" }}>Rachel or the team will be in touch within two working days.</span></span>
                </li>
                <li style={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: "12px", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)" }}>
                  <span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1", color: "#517083" }}>3</span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "17px" }}>In the meantime</span><span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5c615f" }}>Browse our free resources or read the latest from the blog.</span></span>
                </li>
              </ol>
              <div style={{ display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap", paddingTop: "8px" }}><Link href="/resources" className="ax-btn">Free resources</Link><Link href="/blog" className="ax-link" style={{ alignSelf: "flex-start" }}>Read the blog</Link></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ScenarioThanks() {
  return (
    <section>
      <div className="container" style={{ paddingTop: "clamp(48px, 7.78vw, 112px)", paddingBottom: "clamp(48px, 7.78vw, 112px)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="ax-label">Scenario received</p>
          <h1 style={{ margin: 0, fontFamily: "var(--serif-display)", fontWeight: 400, fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: 1.05, letterSpacing: "-0.035em" }}>Thank you for sharing this.</h1>
          <p style={{ margin: 0, fontSize: "19px", lineHeight: 1.7, color: "#3a3e3c" }}>It has gone privately to the Apex Educate team. If we choose it for an episode of If They Only Knew, we will remove anything that could identify you or the people involved.</p>
          <div style={{ display: "flex", gap: "28px", flexWrap: "wrap", paddingTop: "8px" }}>
            <Link href="/podcast" className="btn">Back to the podcast</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChecklistThanks() {
  return (
    <section>
      <div className="container" style={{ paddingTop: "clamp(48px, 7.78vw, 112px)", paddingBottom: "clamp(48px, 7.78vw, 112px)" }}>
        <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 4.44vw, 64px)", alignItems: "center" }}>
          <div style={{ flex: "1 1 440px", minWidth: 0, display: "flex", flexDirection: "column", gap: "22px" }}>
            <p className="ax-label">Your checklist is ready</p>
            <h1 style={{ margin: 0, fontFamily: "var(--serif-display)", fontWeight: 400, fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: 1.05, letterSpacing: "-0.035em" }}>Here is your checklist.</h1>
            <p style={{ margin: 0, fontSize: "19px", lineHeight: 1.7, color: "#3a3e3c" }}>Download it now. We have also emailed you a link, so you can find it again later. Work through the 11 statements with your team, count your ticks, and see where to focus next.</p>
            <div style={{ display: "flex", gap: "28px", alignItems: "center", flexWrap: "wrap", paddingTop: "8px" }}>
              <a href="/downloads/apex-anti-racism-self-assessment-checklist.pdf" target="_blank" rel="noopener" className="btn">Download the checklist (PDF)</a>
              <Link href="/resources" className="ax-link">More free resources</Link>
            </div>
          </div>
          <div style={{ flex: "1 1 440px", minWidth: 0 }}>
            <img src="/images/checklist-preview.jpg" alt="" width={1000} height={841} style={{ width: "100%", height: "auto", borderRadius: "20px", display: "block" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
