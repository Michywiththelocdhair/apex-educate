"use client";

import { useState } from "react";

// Shows a photo with a play button. YouTube only loads when someone presses play,
// so no YouTube cookies are set for visitors who don't watch.
export function YouTubeVideo({ id, title, poster, label = "Play the TEDx talk", height = "clamp(240px, 29.17vw, 420px)" }: { id: string; title: string; poster?: string; label?: string; height?: string }) {
  // Without a poster, use the video's own YouTube thumbnail (an image only, no cookies).
  const [src, setSrc] = useState(poster ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const [playing, setPlaying] = useState(false);
  // Always 16:9, the same shape as YouTube, so thumbnails are never cropped oddly.
  void height;
  const box = { width: "100%", aspectRatio: "16 / 9", height: "auto", borderRadius: "4px", overflow: "hidden", background: "#121313", display: "block", position: "relative" } as const;

  if (playing) {
    return (
      <div style={box}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      </div>
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} style={{ ...box, border: 0, padding: 0, cursor: "pointer", color: "#fff" }}>
      <img src={src} alt="" onError={(e) => { const hq = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; if (src !== hq) setSrc(hq); else e.currentTarget.style.visibility = "hidden"; }} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.72 }} />
      <span style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <svg aria-hidden="true" width="64" height="64" viewBox="0 0 24 24" fill="rgba(0,0,0,0.35)" stroke="currentColor" strokeWidth="1.2">
          <circle cx="12" cy="12" r="10" />
          <path d="M10 8.5v7l6-3.5z" fill="currentColor" />
        </svg>
        <span style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</span>
        <span style={{ fontSize: 12, color: "#d5dee3" }}>Plays from YouTube</span>
      </span>
    </button>
  );
}
