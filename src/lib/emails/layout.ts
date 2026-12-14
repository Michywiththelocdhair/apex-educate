// Shared look for every email: matches the email designs on the canvas.
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function button(label: string, href: string, colour: "navy" | "orange" = "navy") {
  const bg = colour === "orange" ? "#b2551f" : "#1c3445";
  return `<a href="${href}" style="display:inline-block;background:${bg};color:#ffffff;text-decoration:none;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;padding:15px 26px;border-radius:6px">${esc(label)}</a>`;
}

export function p(text: string, opts: { muted?: boolean; size?: number } = {}) {
  return `<p style="margin:0 0 16px;font-size:${opts.size ?? 16}px;line-height:1.65;color:${opts.muted ? "#5c615f" : "#3a3e3c"}">${text}</p>`;
}

export function eyebrow(text: string, orange = false) {
  return `<p style="margin:0 0 10px;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:${orange ? "#b2551f" : "#517083"}">${esc(text)}</p>`;
}

export function h1(text: string) {
  return `<h1 style="margin:0 0 20px;font-family:Georgia,serif;font-weight:400;font-size:30px;line-height:1.2;color:#121313">${esc(text)}</h1>`;
}

export function summary(rows: [string, string][]) {
  return `<table role="presentation" width="100%" style="border-collapse:collapse;background:#fbfaf6;border-radius:6px;margin:0 0 20px">${rows
    .map(([k, v]) => `<tr><td style="padding:10px 16px;font-size:14px;color:#5c615f;border-bottom:1px solid #ecebe5">${esc(k)}</td><td style="padding:10px 16px;font-size:14px;color:#121313;text-align:right;border-bottom:1px solid #ecebe5">${esc(v)}</td></tr>`)
    .join("")}</table>`;
}

export function layout(preview: string, body: string) {
  return `<!doctype html><html lang="en-GB"><body style="margin:0;background:#f5f2e9;font-family:Georgia,serif">
<span style="display:none;max-height:0;overflow:hidden">${esc(preview)}</span>
<table role="presentation" width="100%" style="border-collapse:collapse"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" style="max-width:600px;border-collapse:collapse;background:#ffffff;border-radius:8px">
<tr><td style="padding:24px 36px;border-bottom:1px solid #ecebe5;font-size:22px;color:#121313">Apex Educate</td></tr>
<tr><td style="padding:32px 36px">${body}</td></tr>
<tr><td style="padding:20px 36px;background:#121313;color:#a2b2bb;font-size:13px;line-height:1.6;border-radius:0 0 8px 8px">Apex Educate · admin@apex-educate.co.uk<br>You're getting this because you got in touch with Apex Educate, signed up on our website or have an account with us.</td></tr>
</table></td></tr></table></body></html>`;
}
