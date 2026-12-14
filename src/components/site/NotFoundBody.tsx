// Converted from the "NotFound" design on the canvas. Edit the words directly below.
import Link from "next/link";

export function NotFoundBody() {
  return (
    <>
      <section>
        <div className="container" style={{ paddingTop: "clamp(48px, 7.78vw, 112px)", paddingBottom: "clamp(48px, 7.78vw, 112px)" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <span style={{ fontFamily: "var(--serif-display)", fontSize: "clamp(74px, 8.33vw, 120px)", lineHeight: "1", color: "#eaf0f1", WebkitTextStroke: "1px #517083" }}>404</span>
              <p style={{ margin: "0", fontSize: "12px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#517083" }}>Page not found</p>
              <h1 style={{ margin: "0", fontFamily: "var(--serif-display)", fontWeight: "400", fontSize: "clamp(37px, 4.17vw, 60px)", lineHeight: "1.05", letterSpacing: "-0.035em" }}>We can't find that page.</h1>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#3a3e3c" }}>It may have moved when we updated the website. Try one of these instead, or get in touch and we will point you in the right direction.</p>
              <div style={{ borderBottom: "1px solid rgba(18,19,19,0.11)", marginTop: "8px" }}>
                <Link href="/" style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)", color: "#121313", textDecoration: "none", fontSize: "19px" }}><span>Home</span><span aria-hidden="true">↗</span></Link>
                <Link href="/organisations" style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)", color: "#121313", textDecoration: "none", fontSize: "19px" }}><span>For organisations</span><span aria-hidden="true">↗</span></Link>
                <Link href="/schools" style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)", color: "#121313", textDecoration: "none", fontSize: "19px" }}><span>For schools</span><span aria-hidden="true">↗</span></Link>
                <Link href="/resources" style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)", color: "#121313", textDecoration: "none", fontSize: "19px" }}><span>Resources</span><span aria-hidden="true">↗</span></Link>
                <Link href="/contact" style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid rgba(18,19,19,0.11)", color: "#121313", textDecoration: "none", fontSize: "19px" }}><span>Contact</span><span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
