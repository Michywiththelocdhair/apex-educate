// EQUILEAD — the year's monthly toolkits and workbooks.
// A month opens on the 1st. Change cohortStart for a new cohort.
import type { TextField } from "./types";

export const cohort = { name: "2026 to 2027 cohort", cohortStart: "2026-09-01", discussionSpace: "equilead-2026" };

export type Month = { id: string; month: string; title: string; toolkit?: string; parts: { title: string; fields: TextField[] }[] };

const parts = (topic: string) => [
  { title: "Where you are now", fields: [{ id: "now", label: `How would you describe your school's current position on ${topic.toLowerCase()}? [Placeholder]`, type: "long" as const }] },
  { title: "What the toolkit shows", fields: [{ id: "insight", label: "What stood out to you from this month's toolkit? [Placeholder]", type: "long" as const }] },
  { title: "Your actions", fields: [{ id: "actions", label: "What will you do this month, and with whom? [Placeholder]", type: "long" as const }] },
  { title: "Check-in with your partner", fields: [{ id: "partner", label: "What will you share with your accountability partner? [Placeholder]", type: "long" as const }] },
];

const m = (id: string, month: string, title: string): Month => ({ id, month, title, parts: parts(title) });

export const months: Month[] = [
  m("september", "September", "Launch and partnership building"),
  m("october", "October", "Vision, values and policy review"),
  m("november", "November", "Curriculum audit and representation"),
  m("december", "December", "Staff development and whole-school culture"),
  m("january", "January", "Student voice and leadership"),
  m("february", "February", "Mid-programme review"),
  m("march", "March", "Parent and community engagement"),
  m("april", "April", "Inclusive recruitment and staffing"),
  m("may", "May", "Measuring impact"),
  m("june", "June", "Sustaining the work"),
  m("july", "July", "Closure and celebration"),
];

/** The date a month's workbook opens. */
export function opensOn(index: number) {
  const d = new Date(cohort.cohortStart);
  return new Date(d.getFullYear(), d.getMonth() + index, 1);
}
