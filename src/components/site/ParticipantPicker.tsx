"use client";

import Link from "next/link";
import { useState } from "react";

// Number of participants on the Handling Racist Incidents page. Passes the number to checkout.
export function ParticipantPicker({ pricePence }: { pricePence: number }) {
  const [n, setN] = useState(1);
  const total = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format((pricePence * n) / 100);
  const btn = { width: 48, height: 48, border: 0, background: "var(--cream)", fontSize: 20, cursor: "pointer" } as const;
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label htmlFor="participants" style={{ fontSize: 14 }}>Number of participants</label>
        <div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(18,19,19,0.22)", borderRadius: 6, width: 168, overflow: "hidden" }}>
          <button type="button" aria-label="Fewer participants" style={btn} onClick={() => setN(Math.max(1, n - 1))}>−</button>
          <input id="participants" type="number" min={1} max={500} value={n} onChange={(e) => setN(Math.max(1, Math.min(500, Number(e.target.value) || 1)))} style={{ width: 72, height: 48, border: 0, textAlign: "center", fontFamily: "inherit", fontSize: 16 }} />
          <button type="button" aria-label="More participants" style={btn} onClick={() => setN(Math.min(500, n + 1))}>+</button>
        </div>
        <span aria-live="polite" style={{ fontSize: 14, color: "var(--muted)" }}>Total {total} + VAT a year</span>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 6 }}>
        <Link href={`/checkout/hri/participant?quantity=${n}`} className="ax-btn">Continue</Link>
      </div>
    </>
  );
}
