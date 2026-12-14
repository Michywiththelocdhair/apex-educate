// LEARN, CHALLENGE, APPLY — course content.
// Edit the words in quotes. Anything in [square brackets] is a placeholder waiting for real content.
// To add a video: upload it to Bunny Stream and paste its video ID into bunnyId.
import type { Course, Module, SurveyQuestion } from "./types";

const moduleFeedback = (name: string): SurveyQuestion[] => [
  { id: "useful", type: "scale", question: `How useful was ${name} for your work?`, low: "Not useful", high: "Very useful" },
  { id: "better", type: "text", question: "Anything we could do better?", optional: true },
];

const placeholderTasks = (name: string) => [
  { id: "t1", label: `Task 1. [Task question from the ${name} tasks sheet]`, type: "long" as const },
  { id: "t2", label: `Task 2. [Task question from the ${name} tasks sheet]`, type: "long" as const },
  { id: "t3", label: `Task 3. [Task question from the ${name} tasks sheet]`, type: "long" as const },
];

const placeholderQuiz = (name: string) =>
  [1, 2, 3].map((n) => ({
    id: `q${n}`,
    question: `[Quiz question ${n} from the ${name} quiz]`,
    options: ["[Answer A]", "[Answer B]", "[Answer C]", "[Answer D]"],
    answer: 0,
    explanation: "[Why this is the right answer]",
  }));

function lesson(id: string, title: string, topic: string, intro: string, videos?: Module["videos"]): Module {
  return {
    id,
    title,
    subtitle: "3 videos · tasks · quiz",
    kind: "lesson",
    intro,
    videos: videos ?? [
      { title: "Introduction to the module", length: "[length]" },
      { title: topic, length: "[length]" },
      { title: "Review of the module", length: "[length]" },
    ],
    tasks: placeholderTasks(title),
    quiz: placeholderQuiz(title),
    feedback: moduleFeedback(title),
    documents: [{ title: "Tasks sheet", meta: "PDF" }, { title: "Quiz", meta: "PDF" }],
  };
}

export const learnChallengeApply: Course = {
  slug: "learn-challenge-apply",
  productId: "lca",
  title: "Learn, Challenge, Apply",
  kind: "Online course · Anti-racism",
  intro:
    "Work through the three parts in order. Each Learn module has three short videos, then tasks and a quiz you can do right here. Challenge and Apply walk you through auditing your organisation and acting on what you find.",
  sections: [
    {
      id: "learn",
      number: "01",
      title: "Learn",
      summary: "The structures and impact of white supremacy in organisations, through its four pillars: monetisation, eradication, vilification and indoctrination.",
      intro: { title: "Watch this first: introduction to Learn", length: "[length]" },
      guidance: { title: "Guidance notes for Learn", meta: "How the module works and what you need" },
      modules: [
        lesson("understanding-racism", "Understanding racism and white supremacy", "White privilege", "[Short introduction to the module.] This module focuses on white privilege."),
        lesson("monetisation", "Monetisation", "Power and normality", "[Short introduction to the module.] This module focuses on power and normality."),
        lesson(
          "eradication",
          "Eradication",
          "Defensiveness and indifferent attitudes",
          "Eradication looks at how white supremacy erases, suppresses or dismisses marginalised identities and cultures to keep its dominance. This module focuses on defensiveness and indifferent attitudes: the denial, resistance and dismissal that shut down conversations about racial equity.",
          [
            { title: "Introduction to the module", length: "1:24" },
            { title: "Defensiveness and indifferent attitudes", length: "13:43", poster: "/images/video-eradication.jpg" },
            { title: "Review of the module", length: "[length]" },
          ],
        ),
        lesson("vilification", "Vilification", "Microaggressions", "[Short introduction to the module.] This module focuses on microaggressions."),
        lesson("indoctrination", "Indoctrination", "Colourism", "[Short introduction to the module.] This module focuses on colourism."),
      ],
      wrapUp: { title: "Next steps: moving from Learn to Challenge", length: "[length]" },
    },
    {
      id: "challenge",
      number: "02",
      title: "Challenge",
      summary: "Audit how these systems show up in your organisation, with surveys for leaders and staff.",
      intro: { title: "Watch this first: introduction to Challenge", length: "[length]" },
      guidance: { title: "Guidance notes for Challenge" },
      modules: [
        {
          id: "leadership-survey",
          title: "Cultural competency and anti-racist leadership survey",
          subtitle: "Survey for your leadership team · Fill in online",
          kind: "form",
          intro: "Answer honestly. Your answers are private and give you a score to compare with your team. [Intro from the survey document]",
          survey: [1, 2, 3, 4, 5].map((n) => ({ id: `s${n}`, type: "scale" as const, question: `[Survey statement ${n}]`, low: "Strongly disagree", high: "Strongly agree" })),
          fields: [{ id: "reflection", label: "What stands out to you from your answers?", type: "long" }],
        },
        {
          id: "audit",
          title: "Audit and staff surveys",
          subtitle: "Audit questions · staff surveys · Fill in online",
          kind: "form",
          intro: "Work through the audit questions with your leadership team, then send the staff survey to colleagues. [Intro from the audit document]",
          fields: [1, 2, 3, 4].map((n) => ({ id: `a${n}`, label: `[Audit question ${n}]`, type: "long" as const })),
          documents: [{ title: "Audit questions", meta: "PDF" }, { title: "Staff surveys", meta: "PDF" }],
        },
        {
          id: "scoring",
          title: "Scoring breakdown",
          subtitle: "Score your audit and see where to focus · Read online",
          kind: "reading",
          body: ["[Scoring breakdown text, from the Scoring Breakdown document.]"],
          documents: [{ title: "Scoring breakdown", meta: "PDF" }],
        },
        {
          id: "mentorship",
          title: "Mentorship strategy",
          subtitle: "Set up mentoring that supports the change · Read online",
          kind: "reading",
          body: ["[Mentorship strategy text, from the Mentorship Strategy document.]"],
          documents: [{ title: "Mentorship strategy", meta: "PDF" }],
        },
        {
          id: "post-challenge-survey",
          title: "Post-Challenge survey",
          subtitle: "Tell us how Challenge went · goes to the Apex team",
          kind: "survey",
          sharedWithApex: true,
          survey: [
            { id: "useful", type: "scale", question: "How useful was the Challenge section?", low: "Not useful", high: "Very useful" },
            { id: "change", type: "text", question: "What has changed in your organisation so far?", optional: true },
            { id: "better", type: "text", question: "What could we do better?", optional: true },
          ],
        },
      ],
      wrapUp: { title: "Next steps: moving from Challenge to Apply", length: "[length]" },
    },
    {
      id: "apply",
      number: "03",
      title: "Apply",
      summary: "Plan, act on and track the changes your audit points to.",
      intro: { title: "Watch this first: introduction to Apply", length: "[length]" },
      guidance: { title: "Guidance notes for Apply" },
      modules: [
        {
          id: "planning",
          title: "Planning for change",
          subtitle: "Turn your audit results into priorities · Read online",
          kind: "reading",
          body: ["[Planning for change text, from the Planning for Change document.]"],
          documents: [{ title: "Planning for change", meta: "PDF" }],
        },
        {
          id: "action-plan",
          title: "Implementation action plan",
          subtitle: "Your plan, saved as you go",
          kind: "form",
          intro: "Write your plan here. It saves as you type and only you can see it.",
          fields: [
            { id: "priority", label: "Your top priority from the audit", type: "long" },
            { id: "actions", label: "Actions you'll take", type: "long" },
            { id: "owner", label: "Who is responsible", type: "short" },
            { id: "when", label: "By when", type: "short" },
            { id: "measure", label: "How you'll know it has worked", type: "long" },
          ],
        },
        {
          id: "targeted-change",
          title: "Resources for targeted change",
          subtitle: "10 tools, each matched to one of your audit areas",
          kind: "tools",
        },
        {
          id: "post-apply-survey",
          title: "Post-Apply survey",
          subtitle: "Your final feedback on the course · goes to the Apex team",
          kind: "survey",
          sharedWithApex: true,
          survey: [
            { id: "overall", type: "scale", question: "Overall, how useful was the course?", low: "Not useful", high: "Very useful" },
            { id: "recommend", type: "scale", question: "How likely are you to recommend it to a colleague?", low: "Not likely", high: "Very likely" },
            { id: "better", type: "text", question: "What could we do better?", optional: true },
          ],
        },
      ],
      wrapUp: { title: "Congratulations: you have completed the course", length: "[length]" },
    },
  ],
  bonus: [{ title: "Internalised racism" }, { title: "Language" }, { title: "Meritocracy" }, { title: "White innocence" }],
};

// The 10 tools on "Resources for targeted change". Each one links to an audit area.
export const targetedChangeTools = [
  { title: "Leadership Diversity Matrix", area: "Leadership" },
  { title: "ATS Diversity Report", area: "Recruitment" },
  { title: "Exit Interview Template", area: "Retention" },
  { title: "Training and Development Audit", area: "Training" },
  { title: "Communications and Messaging Audit", area: "Communications" },
  { title: "Stakeholder Engagement Audit", area: "Stakeholders" },
  { title: "Data Collection and Reporting Audit", area: "Data" },
  { title: "Policy Review Checklist", area: "Policy" },
  { title: "Product/Service Audit", area: "Products and services" },
  { title: "Advocacy and Social Responsibility Audit", area: "Advocacy" },
];
