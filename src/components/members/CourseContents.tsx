import Link from "next/link";
import type { Course } from "@/content/types";
import { StatusIcon } from "./ui";

// The "Course contents" side menu on module pages.
export function CourseContents({ course, done, current }: { course: Course; done: Set<string>; current?: string }) {
  const total = course.sections.reduce((t, s) => t + s.modules.length, 0);
  const finished = course.sections.reduce((t, s) => t + s.modules.filter((m) => done.has(`${course.slug}/${m.id}`)).length, 0);
  return (
    <nav aria-label="Course contents" className="card" style={{ padding: 24, gap: 14, position: "sticky", top: 24 }}>
      <p className="eyebrow">Course contents</p>
      <span className="small">{finished} of {total} steps complete</span>
      {course.sections.map((s) => (
        <div key={s.id} className="stack" style={{ ["--gap" as string]: "4px" }}>
          <span style={{ display: "flex", justifyContent: "space-between", fontSize: 15, paddingTop: 8, borderTop: "1px solid var(--line)" }}>
            <Link href={`/learning/${course.slug}#${s.id}`} style={{ color: "var(--ink)", textDecoration: "none" }}>{s.title}</Link>
            <span className="small">{s.modules.filter((m) => done.has(`${course.slug}/${m.id}`)).length}/{s.modules.length}</span>
          </span>
          {s.modules.map((m) => (
            <Link key={m.id} href={`/learning/${course.slug}/${m.id}`} aria-current={m.id === current ? "page" : undefined} style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 36, fontSize: 14, color: "var(--ink)", textDecoration: "none", padding: "4px 8px", borderRadius: 6, background: m.id === current ? "var(--pale)" : "transparent" }}>
              <StatusIcon state={done.has(`${course.slug}/${m.id}`) ? "done" : m.id === current ? "now" : "todo"} />
              <span>{m.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
