// The shapes used by the course content files. You shouldn't need to change this file.

export type Video = { title: string; bunnyId?: string; length?: string; poster?: string };
export type Doc = { title: string; file?: string; meta?: string }; // file = path inside private-files/
export type TextField = { id: string; label: string; hint?: string; type?: "short" | "long" };
export type QuizQuestion = { id: string; question: string; options: string[]; answer: number; explanation?: string };
export type SurveyQuestion =
  | { id: string; type: "scale"; question: string; low?: string; high?: string }
  | { id: string; type: "text"; question: string; optional?: boolean }
  | { id: string; type: "choice"; question: string; options: string[] };

export type Module = {
  id: string; // used in the web address, e.g. /learning/learn-challenge-apply/eradication
  title: string;
  subtitle: string; // shown under the title in the course contents
  kind: "lesson" | "form" | "survey" | "reading" | "tools";
  intro?: string;
  videos?: Video[];
  tasks?: TextField[]; // private answers, saved as people type
  quiz?: QuizQuestion[];
  feedback?: SurveyQuestion[]; // anonymous "How was this module?" box
  survey?: SurveyQuestion[]; // kind "survey": anonymous, goes to the Apex team; kind "form": private scored questionnaire
  fields?: TextField[]; // kind "form": private answers
  body?: string[]; // kind "reading": paragraphs shown online
  documents?: Doc[]; // downloads ("Prefer paper?")
  sharedWithApex?: boolean; // shows "goes to the Apex team"
};

export type Section = {
  id: string;
  number: string;
  title: string;
  summary: string;
  intro: Video;
  guidance: Doc;
  modules: Module[];
  wrapUp: Video;
};

export type Course = { slug: string; productId: string; title: string; kind: string; intro: string; sections: Section[]; bonus: Doc[] };
