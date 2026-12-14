"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { readConsent, saveConsent, OPEN_EVENT, type Consent } from "./consent";
import styles from "./CookieBanner.module.css";

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [choices, setChoices] = useState<Consent>({ video: false, analytics: false });
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const existing = readConsent();
    if (existing) setChoices(existing);
    else setShowBanner(true);
    const open = () => setShowChoices(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (showChoices && !d.open) d.showModal();
    if (!showChoices && d.open) d.close();
  }, [showChoices]);

  function finish(consent: Consent) {
    saveConsent(consent);
    setChoices(consent);
    setShowBanner(false);
    setShowChoices(false);
  }

  return (
    <>
      {showBanner && !showChoices && (
        <div role="region" aria-label="Cookie choices" className={styles.banner}>
          <div className={`container ${styles.inner}`}>
            <div className={styles.text}>
              <h2 className="h3" style={{ fontSize: 20 }}>We use a few cookies</h2>
              <p className="p" style={{ fontSize: 15 }}>
                Some keep the site working and keep you logged in. Others let course videos play and help us see which pages are useful.
                We only use those if you say yes. <Link href="/cookies">Cookie notice</Link>
              </p>
            </div>
            <div className={styles.buttons}>
              <button className="btn" onClick={() => finish({ video: true, analytics: true })}>Accept all</button>
              <button className="btn btn--outline" onClick={() => finish({ video: false, analytics: false })}>Reject optional</button>
              <button className={styles.choose} onClick={() => setShowChoices(true)}>Choose</button>
            </div>
          </div>
        </div>
      )}
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="cc-title" onClose={() => setShowChoices(false)}>
        <div className={styles.dialogHead}>
          <h2 id="cc-title" className="h3" style={{ fontSize: 26 }}>Your cookie choices</h2>
          <button className={styles.close} aria-label="Close" onClick={() => setShowChoices(false)}>×</button>
        </div>
        <Toggle label="Strictly necessary" desc="Keep you logged in, remember your cookie choices and keep checkout secure." locked />
        <Toggle label="Video" desc="Let course videos play from our video provider, which may set its own cookies." checked={choices.video} onChange={(v) => setChoices({ ...choices, video: v })} />
        <Toggle label="Analytics" desc="Help us see which pages are useful." checked={choices.analytics} onChange={(v) => setChoices({ ...choices, analytics: v })} />
        <div className={styles.buttons} style={{ paddingTop: 8 }}>
          <button className="btn" onClick={() => finish(choices)}>Save my choices</button>
          <button className="btn btn--outline" onClick={() => finish({ video: false, analytics: false })}>Reject optional</button>
        </div>
        <p className="small" style={{ margin: 0 }}>You can change this at any time from “Cookie settings” at the bottom of every page.</p>
      </dialog>
    </>
  );
}

function Toggle({ label, desc, checked, onChange, locked }: { label: string; desc: string; checked?: boolean; onChange?: (v: boolean) => void; locked?: boolean }) {
  return (
    <div className={styles.toggleRow}>
      <div className="stack" style={{ ["--gap" as string]: "4px" }}>
        <span>{label}</span>
        <span className="small" style={{ lineHeight: 1.55 }}>{desc}</span>
      </div>
      {locked ? (
        <span className="small" style={{ whiteSpace: "nowrap" }}>Always on</span>
      ) : (
        <label className={styles.switch}>
          <input type="checkbox" role="switch" aria-label={label} checked={!!checked} onChange={(e) => onChange?.(e.target.checked)} />
          <span aria-hidden="true" />
        </label>
      )}
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} style={{ background: "none", border: 0, padding: 0, color: "#a2b2bb", font: "inherit", textDecoration: "underline", cursor: "pointer" }}>
      Cookie settings
    </button>
  );
}
