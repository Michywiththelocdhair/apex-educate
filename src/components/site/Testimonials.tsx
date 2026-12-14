"use client";

import { useEffect, useState } from "react";
import { quotes as all, type Quote } from "@/content/testimonials";

// The navy "voices" band, with an optional photo half. Quotes live in src/content/testimonials.ts.
export function Testimonials({ tag, label = "In their words", image }: { tag?: Quote["tags"][number]; label?: string; image?: string }) {
  const quotes = tag ? all.filter((q) => q.tags.includes(tag)) : all;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || quotes.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % quotes.length), 9000);
    return () => clearTimeout(t);
  }, [i, paused, quotes.length]);

  const q = quotes[i];
  const body = (
    <>
      <p className="ax-label">{label}</p>
      <span className="ax-voice-mark" aria-hidden="true">“</span>
      <figure aria-live="polite" style={{ margin: 0, minHeight: "clamp(200px, 20vw, 300px)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
        <blockquote className={`ax-voice ${q.text.length > 120 ? "ax-voice--l" : "ax-voice--xl"}`}>{q.text}</blockquote>
        <figcaption className="ax-voice__who"><b>{q.name}</b>{q.role ? `, ${q.role}` : ""}</figcaption>
      </figure>
      {quotes.length > 1 && (
        <div className="ax-dots">
          {quotes.map((_, n) => (
            <button key={n} type="button" onClick={() => setI(n)} aria-label={`Show quote ${n + 1} of ${quotes.length}`} aria-current={n === i ? "true" : undefined}><span /></button>
          ))}
        </div>
      )}
    </>
  );
  const events = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false) };
  if (image) {
    return (
      <section className="ax-voices ax-voices--photo" aria-roledescription="carousel" aria-label={label} {...events}>
        <div className="ax-voices__text ax-voices__inner">{body}</div>
        <div className="ax-voices__img"><img src={image} alt="" loading="lazy" /></div>
      </section>
    );
  }
  return (
    <section className="ax-voices ax-section" aria-roledescription="carousel" aria-label={label} {...events}>
      <div className="container ax-voices__inner">{body}</div>
    </section>
  );
}
