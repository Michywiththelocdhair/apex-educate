import Link from "next/link";
import { contact } from "./nav";
import { CookieSettingsLink } from "./CookieBanner";
import { NewsletterForm } from "./NewsletterForm";

const col = { display: "flex", flexDirection: "column", gap: 8 } as const;
const head = { fontSize: 14, fontWeight: 500, color: "#ffffff", marginBottom: 4 } as const;
const link = { color: "#c3d3dc", textDecoration: "none" } as const;

export function SiteFooter() {
  return (
    <footer style={{ background: "#0f2233", color: "#e6eef2" }}>
      <div className="container stack" style={{ paddingTop: 48, paddingBottom: 28, ["--gap" as string]: "36px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 36, justifyContent: "space-between" }}>
          <div className="stack" style={{ flex: "1 1 300px", ["--gap" as string]: "12px" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 12, color: "#fff" }}>
              <img src="/images/apex-mark.png" alt="" width={44} height={26} style={{ display: "block" }} />
              <span style={{ display: "flex", flexDirection: "column", gap: 3, fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif', textTransform: "uppercase" }}>
                <span style={{ fontSize: 12, fontWeight: 300, letterSpacing: "0.28em" }}>Apex Educate</span>
                <span style={{ fontSize: 9, fontWeight: 300, letterSpacing: "0.22em", color: "#a2b2bb" }}>Leadership consultancy</span>
              </span>
            </span>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "#b9bdbb", maxWidth: 300 }}>
              Leadership consulting with anti-racism at its core, for organisations and schools.
            </p>
            <NewsletterForm dark />
          </div>
          <div style={{ display: "flex", gap: 56, flexWrap: "wrap", fontSize: 14 }}>
            <div style={col}>
              <span style={head}>Work with us</span>
              <Link href="/organisations" style={link}>Organisations</Link>
              <Link href="/schools" style={link}>Schools</Link>
              <Link href="/speaking" style={link}>Speaking</Link>
              <a href={contact.teamBooks} style={link}>Team book package</a>
            </div>
            <div style={col}>
              <span style={head}>Explore</span>
              <Link href="/about" style={link}>About Rachel</Link>
              <Link href="/case-studies" style={link}>Case studies</Link>
            </div>
            <div style={col}>
              <span style={head}>Resources</span>
              <Link href="/resources" style={link}>Resources</Link>
              <Link href="/podcast" style={link}>Podcast</Link>
              <Link href="/blog" style={link}>Blog</Link>
            </div>
            <div style={col}>
              <span style={head}>Contact</span>
              <Link href="/contact" style={link}>Contact us</Link>
              <a href={`mailto:${contact.email}`} style={link}>{contact.email}</a>
              <a href={contact.linkedin} style={link} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={contact.instagram} style={link} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
              <Link href="/login" style={link}>Log in</Link>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 18, fontSize: 12, color: "#a2b2bb", display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "space-between" }}>
          <span>© {new Date().getFullYear()} Apex Educate</span>
          <span style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <Link href="/privacy" style={{ color: "#a2b2bb" }}>Privacy</Link>
            <Link href="/terms" style={{ color: "#a2b2bb" }}>Terms</Link>
            <Link href="/cookies" style={{ color: "#a2b2bb" }}>Cookies</Link>
            <CookieSettingsLink />
          </span>
        </div>
      </div>
    </footer>
  );
}
