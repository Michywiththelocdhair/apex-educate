// Every website form (contact, invoice request, speaking enquiry, Action Research application,
// waiting list, free downloads...) posts here. We save it and email it to the Apex inbox.
import { NextResponse } from "next/server";
import { db, formSubmissions } from "@/lib/db";
import { sendEmail, adminEmail, siteUrl } from "@/lib/email";
import { esc, layout, h1 } from "@/lib/emails/layout";

const NAMES: Record<string, string> = {
  contact: "Contact form",
  actionresearch: "Action Research application",
  speaking: "Speaking enquiry",
  waitlist: "Waiting list",
  download: "Free download",
  resources: "Free download",
  podcast: "Podcast newsletter sign-up",
  scenario: "Podcast scenario (anonymous)",
};

export async function POST(req: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  const fd = await req.formData();
  const data: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === "string" && v.trim()) data[k] = data[k] ? `${data[k]}, ${v}` : v;
  if (data["company-website"]) return NextResponse.redirect(new URL("/thank-you", siteUrl()), 303); // spam trap

  const email = Object.entries(data).find(([k, v]) => k.includes("email") && v.includes("@"))?.[1] ?? null;
  await db.insert(formSubmissions).values({ form, email, data });

  const title = NAMES[form.replace(/\d+$/, "")] ?? `Website form: ${form}`;
  const rows = Object.entries(data)
    .map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;color:#5c615f;font-size:14px;vertical-align:top">${esc(k.replace(/-/g, " "))}</td><td style="padding:8px 0;font-size:15px">${esc(v)}</td></tr>`)
    .join("");
  await sendEmail({ to: adminEmail, subject: `${title}${email ? ` from ${email}` : ""}`, replyTo: email ?? undefined, html: layout(title, h1(title) + `<table>${rows}</table>`) });

  // Free checklist: email the person their download link too.
  if (form === "download" && email) {
    const link = `${siteUrl()}/downloads/apex-anti-racism-self-assessment-checklist.pdf`;
    const hello = data["first-name"] ? `Hi ${esc(data["first-name"])},` : "Hello,";
    await sendEmail({
      to: email,
      subject: "Your anti-racism self-assessment checklist",
      html: layout("Your checklist", h1("Your checklist is here") + `<p style="font-size:16px;line-height:1.6">${hello}</p><p style="font-size:16px;line-height:1.6">Thank you for downloading the Apex Educate anti-racism self-assessment checklist. You can open it any time from this link:</p><p><a href="${link}" style="display:inline-block;background:#1c3445;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:6px;font-size:14px;letter-spacing:.08em;text-transform:uppercase">Download the checklist</a></p><p style="font-size:16px;line-height:1.6">If you would like to talk through your results, you can book a free 15-minute call with Rachel at ${siteUrl()}/contact.</p><p style="font-size:16px;line-height:1.6">Rachel Clarke<br>Apex Educate</p>`),
    });
  }

  return NextResponse.redirect(new URL(`/thank-you?form=${encodeURIComponent(form)}`, siteUrl()), 303);
}
