// Sends account emails through Resend. Without RESEND_API_KEY (e.g. on your laptop),
// emails are printed in the terminal instead, so you can still click the links.
import "server-only";
import { Resend } from "resend";

const from = process.env.EMAIL_FROM ?? "Apex Educate <admin@apex-educate.co.uk>";
export const adminEmail = process.env.ADMIN_EMAIL ?? "admin@apex-educate.co.uk";
export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function sendEmail({ to, subject, html, replyTo }: { to: string | string[]; subject: string; html: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((h) => h.startsWith("http"));
    console.log(`\n--- EMAIL (not sent: RESEND_API_KEY is not set) ---\nTo: ${to}\nSubject: ${subject}\nLinks: ${links.join("  ")}\n---\n`);
    return;
  }
  const { error } = await new Resend(key).emails.send({ from, to, subject, html, replyTo });
  if (error) console.error("Email failed", error);
}
