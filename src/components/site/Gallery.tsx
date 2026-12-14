"use client";

import { useEffect, useRef, useState } from "react";

export type GalleryPhoto = { src: string; caption: string };

// A grid of photos. Clicking one opens it larger, with arrows to move through them.
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((n) => (n === null ? n : (n + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((n) => (n === null ? n : (n - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  const current = open === null ? null : photos[open];
  const arrow = { width: 48, height: 48, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.4)", background: "rgba(0,0,0,0.3)", color: "#fff", fontSize: 22, cursor: "pointer", flexShrink: 0 } as const;

  return (
    <>
      <div className="gallery">
        {photos.map((p, n) => (
          <button key={p.src} type="button" onClick={() => setOpen(n)} aria-label={`View larger: ${p.caption}`}>
            <img src={p.src} alt={p.caption} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-dialog" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
        {current && (
          <div style={{ display: "flex", alignItems: "center", gap: 16, maxWidth: "min(1200px, 94vw)" }}>
            <button type="button" style={arrow} aria-label="Previous photo" onClick={() => setOpen((open! - 1 + photos.length) % photos.length)}>‹</button>
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 12, alignItems: "center", minWidth: 0 }}>
              <img src={current.src} alt={current.caption} style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: 4, display: "block" }} />
              <figcaption style={{ color: "#e6e7e3", fontSize: 15, textAlign: "center" }}>{current.caption}</figcaption>
            </figure>
            <button type="button" style={arrow} aria-label="Next photo" onClick={() => setOpen((open! + 1) % photos.length)}>›</button>
          </div>
        )}
        <button type="button" onClick={() => setOpen(null)} aria-label="Close" style={{ ...arrow, position: "fixed", top: 20, right: 20 }}>×</button>
      </dialog>
    </>
  );
}
