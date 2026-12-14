// The cream page with a white card used by log in, reset password and set password.
export function AuthShell({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="bg-cream">
      <div className="container section">
        <div style={{ maxWidth: aside ? 980 : 520, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 72px)", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <div className="card" style={{ padding: "clamp(24px, 3vw, 44px)", gap: 22 }}>{children}</div>
          </div>
          {aside && <div style={{ flex: "1 1 320px", minWidth: 0 }}>{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function Field({ label, name, type = "text", autoComplete, hint, required = true, defaultValue }: { label: string; name: string; type?: string; autoComplete?: string; hint?: string; required?: boolean; defaultValue?: string }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}{!required && <span className="small"> (optional)</span>}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} required={required} defaultValue={defaultValue} className="input" />
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}
