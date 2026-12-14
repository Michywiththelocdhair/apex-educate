import type { MetadataRoute } from "next";

const pages = ["", "/about", "/organisations", "/schools", "/inclusive-classroom-toolkit", "/handling-racist-incidents", "/betty-campbells-pathway", "/learn-challenge-apply", "/leadership-development", "/action-research", "/resources", "/resources/self-assessment-checklist", "/blog", "/blog/authenticity-in-leadership", "/podcast", "/contact", "/speaking", "/case-studies", "/case-studies/vale-of-glamorgan", "/privacy", "/terms", "/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.apex-educate.co.uk";
  return pages.map((p) => ({ url: `${base}${p}` }));
}
