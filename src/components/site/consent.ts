// Cookie consent: stored in a first-party cookie for 12 months.
// "video" lets Bunny Stream videos load; "analytics" is off unless someone opts in.
export type Consent = { video: boolean; analytics: boolean };
export const CONSENT_COOKIE = "cookie_consent";
export const OPEN_EVENT = "apex:open-cookie-settings";
export const CHANGE_EVENT = "apex:consent-changed";

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((c) => c.startsWith(CONSENT_COOKIE + "="));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split("=")[1])) as Consent;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent) {
  const value = encodeURIComponent(JSON.stringify(consent));
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax; Secure`;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: consent }));
}
