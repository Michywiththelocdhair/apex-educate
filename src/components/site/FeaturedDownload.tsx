// The one free download the site is promoting right now.
// To swap it for a different download later, change the details in `featured` below:
// every page that shows the feature (homepage, schools, resources) updates together.
import Link from "next/link";
import type { ReactNode } from "react";

export const featured = {
  kind: "Free checklist",
  title: "Anti-racism self-assessment checklist",
  text: "Find out where your school or organisation stands on anti-racism, and what to work on next.",
  points: [
    "11 statements across leadership, culture, education and action",
    "A simple score that shows where you stand today",
    "Clear next steps, whatever your starting point",
  ],
  image: "/images/checklist-preview.jpg",
  imageAlt: "The Apex Educate anti-racism self-assessment checklist: cover and first page",
  href: "/resources/self-assessment-checklist",
  button: "Get the free checklist",
  note: "Free. We'll email you a copy too.",
};

export function FeaturedDownload({ heading, dark = false }: { heading?: ReactNode; dark?: boolean }) {
  return (
    <div className={`ax-feature${dark ? " ax-feature--dark" : ""}`}>
      <div className="ax-feature__art">
        <img src={featured.image} alt={featured.imageAlt} loading="lazy" />
      </div>
      <div className="ax-stack" style={{ ["--gap" as string]: "18px" }}>
        <h2 className="ax-h2">{heading ?? featured.title}</h2>
        <p className="ax-p">{featured.text}</p>
        <ul className="ax-feature__points">
          {featured.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="ax-actions" style={{ paddingTop: 6, alignItems: "center" }}>
          <Link href={featured.href} className={`ax-btn ${dark ? "ax-btn--glow" : "ax-btn--ember"}`}>{featured.button}</Link>
          <span className="ax-small" style={dark ? { color: "#c3d3dc" } : undefined}>{featured.note}</span>
        </div>
      </div>
    </div>
  );
}
