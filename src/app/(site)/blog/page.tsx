// Converted from the "Blog" design on the canvas. Edit the words directly below.
import { NewsletterBand } from "@/components/site/NewsletterBand";
import Link from "next/link";

export const metadata = { title: "Blog" };

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            <div style={{ maxWidth: "820px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <p className="ax-label">Blog</p>
                <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Writing on leadership, <em>race and belonging.</em></h1>
                <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>Rachel writes about what she sees in schools, organisations and the news, and what leaders can do about it.</p>
              </div>
            </div>
            <div role="group" aria-label="Filter by topic" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid #1c3445", background: "#1c3445", color: "#ffffff", fontFamily: "inherit", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>All</button>
              <button type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(18,19,19,0.2)", background: "#ffffff", color: "#121313", fontFamily: "inherit", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>Leadership</button>
              <button type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(18,19,19,0.2)", background: "#ffffff", color: "#121313", fontFamily: "inherit", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>Schools</button>
              <button type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(18,19,19,0.2)", background: "#ffffff", color: "#121313", fontFamily: "inherit", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>Belonging</button>
              <button type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(18,19,19,0.2)", background: "#ffffff", color: "#121313", fontFamily: "inherit", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>Society</button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container" style={{ paddingTop: "0px", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "clamp(20px, 2.78vw, 40px)", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "360px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Society</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "clamp(26px, 2.78vw, 40px)", lineHeight: "1.18", letterSpacing: "-0.02em" }}>The contradiction in Europe’s “freedom” debate is impossible to ignore</span><span style={{ fontSize: "18px", lineHeight: "1.6", color: "#4a4f4d" }}>Are women free to wear what they want, or only what white Europeans are comfortable seeing?</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>May 21, 2026 · 1 min read</span></Link>
              <div className="grid-3" style={{ gap: "20px" }}>
                <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Belonging</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Unravelling and reweaving: finding hope in the nation's frayed fabric of belonging</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>Britain is wrestling with identity and belonging. What it means to be British is being explored more urgently than ever.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Mar 19, 2026 · 4 min read</span></Link>
                <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Leadership</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Racism: the background noise we must not ignore</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>A week of honest conversations, openness and courage, set against the heaviness of the current climate.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Feb 13, 2026 · 2 min read</span></Link>
                <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Schools</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Reflecting on a year of collective anti-racist work</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>A thank you to every educator, leader and partner from a year of action research, Early Years work and curriculum reviews.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Dec 19, 2025 · 3 min read</span></Link>
                <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Leadership</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Authenticity in leadership: why the 3 Cs still matter</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>Authentic leadership requires deep presence, and presence is not something you can teach through policies or scripts.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Dec 3, 2025 · 2 min read</span></Link>
                <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Schools</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>When the streets reach the classroom: why anti-racism education matters now</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>As anti-immigration protests spread across the UK, what should schools be doing in their classrooms?</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Sep 10, 2025 · 2 min read</span></Link>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", paddingTop: "12px" }}>
              <button type="button" className="ax-btn ax-btn--ghost">Load more articles</button>
            </div>
          </div>
        </div>
      </section>
      <NewsletterBand form="blog" />
    </>
  );
}
