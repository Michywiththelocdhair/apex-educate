import type { Metadata } from "next";
import { PT_Serif_Caption, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/site/CookieBanner";

const display = PT_Serif_Caption({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });
// Hanken Grotesk carries the site (headings, body, buttons). PT Serif Caption is kept for quotes: the voices of the people Rachel works with.
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Apex Educate", template: "%s · Apex Educate" },
  description: "Leadership consulting with anti-racism at its core, for organisations and schools.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
