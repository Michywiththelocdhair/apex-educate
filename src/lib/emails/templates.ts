// Every email the site sends. Words match the email designs on the canvas.
import { button, eyebrow, h1, layout, p, summary, esc } from "./layout";

const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function resetEmail(link: string) {
  return {
    subject: "Reset your Apex Educate password",
    html: layout("Choose a new password. The link works for 1 hour.",
      h1("Reset your password") + p("We got a request to reset the password for your Apex Educate account. Use the button below to choose a new one. The link works for 1 hour.") +
      `<p style="margin:0 0 20px">${button("Choose a new password", link)}</p>` +
      p("Didn't ask for this? You can ignore this email. Your password won't change.", { muted: true, size: 14 })),
  };
}

export function welcomeEmail(name: string, productName: string, link: string) {
  return {
    subject: `You're in: ${productName}`,
    html: layout("Set your password to start.",
      eyebrow("Order confirmed") + h1(`Welcome${name ? `, ${esc(name)}` : ""}. You're in.`) +
      p(`Thank you for your order. ${esc(productName)} is ready for you. First, choose a password for your account. The link works for 7 days.`) +
      `<p style="margin:0 0 20px">${button("Set your password", link, "orange")}</p>` +
      p("Your receipt comes in a separate email from our payment provider, Stripe.", { muted: true, size: 14 })),
  };
}

export function inviteEmail(inviter: string, organisation: string | null, productName: string, link: string) {
  return {
    subject: `${inviter} has added you to ${productName}`,
    html: layout("Choose a password to get started.",
      h1(`You've been added to ${productName}`) +
      p(`${esc(inviter)}${organisation ? ` at ${esc(organisation)}` : ""} has added you to their team plan. Choose a password to get started. The link works for 7 days.`) +
      `<p style="margin:0 0 20px">${button("Choose a password", link, "orange")}</p>` +
      p("Your team lead will see which modules you've finished, but never what you write.", { muted: true, size: 14 })),
  };
}

export function renewalReminderEmail(o: { name: string; productName: string; planName: string; renewsOn: Date; amount: string; card: string; manageLink: string; resumeLink: string }) {
  return {
    subject: `Your ${o.productName} plan renews on ${fmtDate(o.renewsOn)}`,
    html: layout("Nothing to do. Here are the details.",
      eyebrow("Renewal reminder") + h1(`Your plan renews on ${fmtDate(o.renewsOn)}`) +
      p(`Hi ${esc(o.name || "there")},`) +
      p(`Just a heads-up: your ${esc(o.productName)} plan renews automatically in 14 days. You don't need to do anything to keep your access.`) +
      summary([["Plan", `${o.productName} · ${o.planName}`], ["Renews on", fmtDate(o.renewsOn)], ["Amount", o.amount], ["Card", o.card]]) +
      `<p style="margin:0 0 20px">${button("Manage my plan", o.manageLink)}</p>` +
      p(`Want to pick up where you left off? <a href="${o.resumeLink}" style="color:#1c3445">Open My Learning</a>.`, { size: 15 }) +
      p("Don't want to renew? You can cancel from your account page before the renewal date and keep access until then.", { muted: true, size: 14 })),
  };
}

export function paymentFailedEmail(o: { name: string; productName: string; planName: string; amount: string; accessUntil: Date; nextTry?: Date | null; manageLink: string }) {
  return {
    subject: "Action needed: we couldn't renew your plan",
    html: layout(`Your access continues until ${fmtDate(o.accessUntil)}. Update your card to keep it.`,
      eyebrow("Action needed", true) + h1("We couldn't take your renewal payment") +
      p(`Hi ${esc(o.name || "there")},`) +
      p(`We tried to renew your ${esc(o.productName)} plan today, but the payment didn't go through. This usually happens when a card has expired or the bank has blocked the payment.`) +
      `<div style="border:1px solid #b2551f;border-radius:6px;padding:16px 18px;margin:0 0 20px"><p style="margin:0 0 6px;font-size:16px;color:#121313"><strong>Your access continues until ${fmtDate(o.accessUntil)}.</strong></p><p style="margin:0;font-size:15px;line-height:1.6;color:#3a3e3c">You and your team can keep using the course as normal while you sort out payment. Nothing is lost.</p></div>` +
      summary([["Plan", `${o.productName} · ${o.planName}`], ["Amount due", o.amount], ...(o.nextTry ? ([["We'll try again", fmtDate(o.nextTry)]] as [string, string][]) : [])]) +
      `<p style="margin:0 0 20px">${button("Update payment details", o.manageLink, "orange")}</p>` +
      p("Prefer to pay by invoice, or need more time? Just reply to this email and we'll sort it out with you.", { muted: true, size: 14 })),
  };
}

export function accessEndingEmail(o: { name: string; productName: string; accessUntil: Date; manageLink: string }) {
  return {
    subject: "3 days left to keep your Apex Educate access",
    html: layout(`Update your payment details by ${fmtDate(o.accessUntil)} to keep the course.`,
      eyebrow("3 days left", true) + h1(`Your access pauses on ${fmtDate(o.accessUntil)}`) +
      p(`Hi ${esc(o.name || "there")},`) +
      p(`We still haven't been able to take payment for your ${esc(o.productName)} plan. To keep access, please update your payment details by <strong>${fmtDate(o.accessUntil)}</strong>.`) +
      `<p style="margin:0 0 20px">${button("Keep my access", o.manageLink, "orange")}</p>` +
      p("<strong style=\"color:#121313\">What happens if access pauses?</strong> You and your team won't be able to open the course until payment goes through. Your progress, task answers and action plan are kept safe for 12 months, so you can pick up exactly where you left off.") +
      p("Decided not to continue? No need to do anything. Thank you for learning with us.", { muted: true, size: 14 })),
  };
}
