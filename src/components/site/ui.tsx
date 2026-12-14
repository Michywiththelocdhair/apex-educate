import Link from "next/link";
import { contact } from "./nav";

export function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  );
}

export function BookCall({ ghost, light, sea, children = "Book a free call" }: { ghost?: boolean; light?: boolean; sea?: boolean; children?: React.ReactNode }) {
  return (
    <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className={`ax-btn${ghost ? " ax-btn--ghost" : ""}${light ? " ax-btn--light" : ""}${sea ? " ax-btn--sea" : ""}`}>{children}</a>
  );
}

export function OfferRow({ href, title, meta, text, external }: { href: string; title: string; meta?: string; text: string; external?: boolean }) {
  const inner = (
    <>
      <div><div className="ax-row__title">{title}</div>{meta && <div className="ax-row__meta">{meta}</div>}</div>
      <p className="ax-p" style={{ fontSize: 16 }}>{text}</p>
      <span className="ax-row__go"><Arrow /></span>
    </>
  );
  return external
    ? <a href={href} className="ax-row" target="_blank" rel="noopener noreferrer">{inner}</a>
    : <Link href={href} className="ax-row">{inner}</Link>;
}

export function ClosingCall({ title, text }: { title: React.ReactNode; text: string }) {
  return (
    <section className="ax-section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="ax-cta">
          <h2 className="ax-mega">{title}</h2>
          <p className="ax-lead">{text}</p>
          <div className="ax-actions">
            <BookCall />
            <a href={`mailto:${contact.email}`} className="ax-btn ax-btn--ghost">Email Rachel</a>
          </div>
        </div>
      </div>
    </section>
  );
}
