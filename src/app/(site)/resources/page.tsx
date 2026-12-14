// Converted from the "Resources" design on the canvas. Edit the words directly below.
import { NewsletterBand } from "@/components/site/NewsletterBand";
import { YouTubeVideo } from "@/components/site/YouTubeVideo";
import Link from "next/link";
import { FeaturedDownload } from "@/components/site/FeaturedDownload";

export const metadata = { title: "Free resources" };

export default function Page() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 6.67vw, 96px)", paddingBottom: "clamp(48px, 6.67vw, 96px)" }}>
          <div style={{ maxWidth: "860px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>Free resources for <em>leaders and educators.</em></h1>
              <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3a3e3c" }}>Downloads, conversations and writing from Rachel to help you start, or keep going, with anti-racist leadership in your school or organisation.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="free">
        <div className="container" style={{ paddingTop: "0px", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <FeaturedDownload heading={<>Start with <em>something practical.</em></>} />
        </div>
      </section>
      <section style={{ background: "#1c3445" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)", color: "#ffffff" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 5.0vw, 72px)", alignItems: "center" }}>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <p className="ax-label ax-label--light">Podcast</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em", color: "#ffffff" }}>If They Only Knew</h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#d5dee3" }}>A short-form talk series where real school and workplace scenarios about race, inclusion and leadership are unpacked with care and honesty.</p>
                <div style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}><Link href="/podcast" className="ax-link ax-link--light" style={{ alignSelf: "flex-start" }}>Watch the episodes</Link><Link href="/podcast#form" className="ax-link ax-link--light" style={{ alignSelf: "flex-start" }}>Submit a scenario anonymously</Link></div>
              </div>
            </div>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <YouTubeVideo id="0Vo5xoqeckg" title="If They Only Knew, Episode 1: Fitting In, Being Heard & The Risk of Silence in the Workplace" label="Play episode 1" height="clamp(240px, 27.78vw, 400px)" />
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "20px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="ax-label">From the blog</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(27px, 3.06vw, 44px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Latest writing</h2>
              </div>
              <Link href="/blog" className="ax-link" style={{ alignSelf: "flex-start" }}>All articles</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "20px" }}>
              <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Society</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>The contradiction in Europe’s “freedom” debate is impossible to ignore</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>Are women free to wear what they want, or only what white Europeans are comfortable seeing?</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>May 21, 2026 · 1 min read</span></Link>
              <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Belonging</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Unravelling and reweaving: finding hope in the nation's frayed fabric of belonging</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>Britain is wrestling with identity and belonging. What it means to be British is being explored more urgently than ever.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Mar 19, 2026 · 4 min read</span></Link>
              <Link href="/blog/authenticity-in-leadership" style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px", textDecoration: "none", color: "#121313", padding: "28px", background: "#eef4f7", border: "1px solid rgba(18,19,19,0.11)", borderRadius: "16px", boxSizing: "border-box", minHeight: "300px" }}><span style={{ fontSize: "14px", color: "#517083" }}>Leadership</span><span style={{ fontFamily: "var(--serif-display)", fontSize: "24px", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Racism: the background noise we must not ignore</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#4a4f4d" }}>A week of honest conversations, openness and courage, set against the heaviness of the current climate.</span><span style={{ marginTop: "auto", paddingTop: "8px", fontSize: "13px", color: "#5c615f" }}>Feb 13, 2026 · 2 min read</span></Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#eef4f7" }}>
        <div className="container" style={{ paddingTop: "clamp(48px, 8.33vw, 120px)", paddingBottom: "clamp(48px, 8.33vw, 120px)" }}>
          <div className="stack-mobile" style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 6.11vw, 88px)", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <p className="ax-label">Case studies</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.36vw, 34px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>See the work <em>in practice.</em></h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>How the Vale of Glamorgan worked with Apex Educate on anti-racist professional learning for its leaders.</p>
                <Link href="/case-studies/vale-of-glamorgan" className="ax-link" style={{ alignSelf: "flex-start" }}>Read the case study</Link>
              </div>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <p className="ax-label">Ready for more?</p>
                <h2 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(26px, 2.36vw, 34px)", lineHeight: "1.12", letterSpacing: "-0.03em" }}>Paid toolkits <em>and courses.</em></h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>The Inclusive Classroom Toolkit, Handling Racist Incidents, Betty Campbell's Pathway and the Learn, Challenge, Apply course. Buy online and start today.</p>
                <Link href="/schools" className="ax-link" style={{ alignSelf: "flex-start" }}>Browse toolkits and courses</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <NewsletterBand form="resources" />
    </>
  );
}
