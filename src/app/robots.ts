import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.apex-educate.co.uk";
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/learning", "/account", "/checkout", "/order-confirmed", "/api"] }], sitemap: `${base}/sitemap.xml` };
}
