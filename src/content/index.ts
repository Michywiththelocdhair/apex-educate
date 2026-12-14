import { learnChallengeApply } from "./learn-challenge-apply";
import type { Course } from "./types";

export const courses: Course[] = [learnChallengeApply];

export function findCourse(slug: string) {
  return courses.find((c) => c.slug === slug) ?? null;
}

export function findModule(courseSlug: string, moduleId: string) {
  const course = findCourse(courseSlug);
  for (const s of course?.sections ?? []) {
    const i = s.modules.findIndex((m) => m.id === moduleId);
    if (i >= 0) return { ...s.modules[i], section: s, index: i };
  }
  return null;
}

/** Every module in order, for "next module" links and progress counts. */
export function allModules(course: Course) {
  return course.sections.flatMap((s) => s.modules.map((m, index) => ({ ...m, section: s, index })));
}
