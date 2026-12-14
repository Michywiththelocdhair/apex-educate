"use client";
// Action Research application form. The pill slides to whichever option is picked.
// Links to #apply-virtual or #apply-bespoke open the form with that option already picked.
import { useEffect, useState } from "react";

type Option = "virtual" | "bespoke";

const OPTIONS: { id: Option; label: string }[] = [
  { id: "virtual", label: "Virtual cohort" },
  { id: "bespoke", label: "School, cluster or local authority" },
];

export function ArpApply() {
  const [option, setOption] = useState<Option>("virtual");

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#apply-bespoke") setOption("bespoke");
      if (window.location.hash === "#apply-virtual") setOption("virtual");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const bespoke = option === "bespoke";

  return (
    <form action="/api/forms/actionresearch" method="post" className="arp-form">
      <fieldset className="arp-switch" data-active={option}>
        <legend className="sr-only">Programme option</legend>
        <span className="arp-switch__pill" aria-hidden="true" />
        {OPTIONS.map((o) => (
          <label key={o.id} className={option === o.id ? "is-on" : undefined}>
            <input type="radio" name="programme-option" value={o.label} checked={option === o.id} onChange={() => setOption(o.id)} />
            {o.label}
          </label>
        ))}
      </fieldset>

      <div className="grid-2" style={{ gap: "20px" }}>
        <label className="arp-field">Name<input type="text" name="name" required autoComplete="name" /></label>
        <label className="arp-field">Email address<input type="email" name="email-address" required autoComplete="email" /></label>
        <label className="arp-field">{bespoke ? "School, cluster or local authority" : "School"}<input type="text" name="school" autoComplete="organization" /></label>
        <label className="arp-field">Position or role<input type="text" name="position-or-role" /></label>
        {bespoke && (
          <>
            <label className="arp-field arp-field--full">Where are your schools? <span className="arp-opt">(optional)</span><input type="text" name="location" placeholder="City or region" /></label>
            <label className="arp-field arp-field--full">Preferred dates <span className="arp-opt">(optional)</span><input type="text" name="preferred-dates" /></label>
          </>
        )}
        <label className="arp-field arp-field--full">Anything you would like the sessions to address? <span className="arp-opt">(optional)</span><textarea rows={4} name="anything-you-would-like-the-sessions-to-address" /></label>
      </div>
      <input type="text" name="company-website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <div className="ax-actions" style={{ alignItems: "center" }}>
        <button type="submit" className="ax-btn">Send application</button>
        <span className="ax-small">We reply within two working days.</span>
      </div>
    </form>
  );
}
