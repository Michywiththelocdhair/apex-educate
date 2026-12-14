"use client";

import { useEffect, useState } from "react";
import { readConsent, saveConsent, CHANGE_EVENT } from "@/components/site/consent";

// Plays a Bunny Stream video once the viewer has allowed video cookies.
export function VideoPlayer({ src, title, poster }: { src: string | null; title: string; poster?: string }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    setAllowed(!!readConsent()?.video);
    const on = () => setAllowed(!!readConsent()?.video);
    window.addEventListener(CHANGE_EVENT, on);
    return () => window.removeEventListener(CHANGE_EVENT, on);
  }, []);

  if (src && allowed)
    return (
      <div className="video">
        <iframe src={src} title={title} loading="lazy" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>
    );

  return (
    <div className="video" style={poster ? { backgroundImage: `linear-gradient(rgba(18,19,19,0.45), rgba(18,19,19,0.45)), url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="12" cy="12" r="10" /><path d="M10 8.5v7l6-3.5z" /></svg>
      <span className="video__label">{title}</span>
      {!src ? (
        <span style={{ fontSize: 13, color: "#c9d6dd" }}>Video coming soon</span>
      ) : allowed === false ? (
        <button className="btn btn--light" style={{ minHeight: 40 }} onClick={() => saveConsent({ ...(readConsent() ?? { analytics: false }), video: true })}>Allow video cookies to play</button>
      ) : null}
    </div>
  );
}
