import Link from "next/link";

export function StatusIcon({ state }: { state: "done" | "now" | "todo" }) {
  if (state === "done") return <svg aria-label="Done" role="img" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "0 0 auto" }}><circle cx="12" cy="12" r="10" fill="#1c3445" /><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2" /></svg>;
  if (state === "now") return <svg aria-label="In progress" role="img" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "0 0 auto" }}><circle cx="12" cy="12" r="9.5" fill="none" stroke="#b2551f" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="#b2551f" /></svg>;
  return <svg aria-label="Not started" role="img" width="20" height="20" viewBox="0 0 24 24" style={{ flex: "0 0 auto" }}><circle cx="12" cy="12" r="9.5" fill="none" stroke="rgba(18,19,19,0.3)" strokeWidth="1.5" /></svg>;
}

export const IconPlay = () => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M10 8.5v7l6-3.5z" /></svg>;
export const IconDoc = () => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>;
export const IconForm = () => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;

/** A download row. Files live in private-files/ and are only served to people with access. */
export function DocRow({ title, meta, file, action = "Open", icon }: { title: string; meta?: string; file?: string; action?: string; icon?: React.ReactNode }) {
  const inner = (
    <>
      {icon ?? <IconDoc />}
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 16 }}>{title}</span><span className="docrow__meta">{file ? meta ?? "PDF" : `${meta ? meta + " · " : ""}coming soon`}</span></span>
      <span className="docrow__action">{file ? action : ""}</span>
    </>
  );
  return file ? <a className="docrow" href={`/api/files/${file}`}>{inner}</a> : <div className="docrow" aria-disabled="true" style={{ color: "var(--muted)" }}>{inner}</div>;
}

export function BackLink({ href = "/learning", children = "← My Learning" }: { href?: string; children?: React.ReactNode }) {
  return <Link href={href} style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--label)", textDecoration: "none" }}>{children}</Link>;
}

export function NoAccess({ product, page }: { product: string; page: string }) {
  return (
    <div className="container section">
      <div className="card" style={{ maxWidth: 640 }}>
        <p className="eyebrow">No access yet</p>
        <h1 className="h2">You don't have access to {product}</h1>
        <p className="p">If your school or organisation has bought it, ask the person who manages your plan to add you. Otherwise, you can buy it now.</p>
        <div className="row"><Link href={page} className="btn">See plans and prices</Link><Link href="/learning" className="textlink">Back to My Learning</Link></div>
      </div>
    </div>
  );
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div className="stack" style={{ ["--gap" as string]: "8px", maxWidth: 520 }}>
      <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label="Progress"><span style={{ width: `${value}%` }} /></div>
      <span className="small">{label}</span>
    </div>
  );
}
