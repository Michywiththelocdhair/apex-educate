// INCLUSIVE CLASSROOM TOOLKIT and HANDLING RACIST INCIDENTS — documents.
// Each document can have a file for each language version: england, wales, cymraeg.
// Put the files in private-files/toolkit/ or private-files/hri/ and add the file names here.

export type VersionedDoc = { title: string; meta: string; files?: Partial<Record<"england" | "wales" | "cymraeg", string>>; video?: boolean };

export const toolkitStages: { id: string; number: string; title: string; intro: string; docs: VersionedDoc[] }[] = [
  {
    id: "foundation", number: "01", title: "Laying the foundation",
    intro: "Assess where your school stands and plan how anti-racism fits your values and curriculum.",
    docs: [
      { title: "Concept cartoons", meta: "PDF" },
      { title: "Parent meeting presentation", meta: "Slides" },
      { title: "Parent meeting walkthrough", meta: "Video", video: true },
      { title: "Anti-racist curriculum implementation pack", meta: "PDF · equity audit, mapping grid, benchmarks, vocabulary bank" },
    ],
  },
  {
    id: "assess", number: "02", title: "Assess and reflect",
    intro: "Review your curriculum, policies and learning environment, and see where to start.",
    docs: [{ title: "Staff audit tool", meta: "Word document" }, { title: "Curriculum audit tool", meta: "Word document" }, { title: "Student experience audit tool", meta: "Word document" }],
  },
  {
    id: "teach", number: "03", title: "Teach with impact",
    intro: "Ready-to-use lessons with slides and class resources.",
    docs: [
      { title: "Lesson plan: Privilege", meta: "PDF and slides" },
      { title: "Lesson plan: Anti-Islamic Hate", meta: "PDF and slides" },
      { title: "Lesson plan: Environment and Racial Justice", meta: "PDF and slides" },
      { title: "Educator guide: Beyond Traditional Narratives", meta: "PDF" },
    ],
  },
  {
    id: "incidents", number: "04", title: "Handling racist incidents",
    intro: "Conversation guides for after an incident, and everything you need to train staff.",
    docs: [
      { title: "Staff training facilitation guide", meta: "PDF" },
      { title: "Scripted conversations for staff", meta: "PDF" },
      { title: "Scripted conversations for students", meta: "PDF" },
      { title: "“Kind Words Matter” student presentation", meta: "Slides" },
      { title: "Scripted conversations with parents", meta: "PDF" },
    ],
  },
];

// Standard and College editions (College uses "students" in place of "pupils").
export const hriStandard: { id: string; title: string; intro: string; docs: VersionedDoc[] }[] = [
  { id: "staff", title: "For staff", intro: "Guidance on responding to an incident, and on training your colleagues.", docs: [{ title: "Incident response protocol", meta: "PDF" }, { title: "Staff training facilitation guide", meta: "PDF" }, { title: "Scripted conversations for staff", meta: "PDF" }] },
  { id: "pupils", title: "For pupils", intro: "Conversations with the pupils involved, and a class presentation.", docs: [{ title: "Scripted conversations for pupils", meta: "PDF" }, { title: "“Kind Words Matter” presentation", meta: "Slides" }] },
  { id: "parents", title: "For parents and carers", intro: "Talking with families about what happened and what happens next.", docs: [{ title: "Scripted conversations with parents", meta: "PDF" }, { title: "Letter template for parents", meta: "Word document" }] },
];

// GEMS and Standalone editions: six parts, in order.
export const hriGems: { id: string; title: string; intro: string; docs: VersionedDoc[] }[] = [
  { id: "what", title: "What counts as a racist incident", intro: "A clear definition, with examples staff can recognise, from name-calling to exclusion. [Short text]", docs: [{ title: "What counts as a racist incident", meta: "Video", video: true }, { title: "Definitions and examples", meta: "PDF" }] },
  { id: "learning", title: "From punishment to learning", intro: "Why sanctions alone rarely change behaviour, and what a learning-focused response looks like. [Short text]", docs: [{ title: "From punishment to learning", meta: "Video", video: true }, { title: "Restorative response guide", meta: "PDF" }] },
  { id: "voice", title: "Student voice", intro: "How to hear from the student who was harmed, and from witnesses, without putting them on the spot. [Short text]", docs: [{ title: "Student voice prompts", meta: "PDF" }] },
  { id: "part", title: "Make it part of learning", intro: "Turning an incident into teaching for the whole class, with care. [Short text]", docs: [{ title: "“Kind Words Matter” presentation", meta: "Slides" }, { title: "Class discussion plan", meta: "PDF" }] },
  { id: "staff", title: "Staff responses", intro: "What to say in the moment, what to record, and who to tell. [Short text]", docs: [{ title: "Incident response protocol", meta: "PDF" }, { title: "Recording form", meta: "Word document" }] },
  { id: "scripts", title: "Scripted conversations", intro: "Word-for-word guides for conversations with students, staff and parents.", docs: [{ title: "Scripted conversations for students", meta: "PDF" }, { title: "Scripted conversations for staff", meta: "PDF" }, { title: "Scripted conversations with parents", meta: "PDF" }] },
];

export const betty = {
  pathwayUrl: "", // [Link to the interactive 3D pathway]
  entryFormUrl: "", // [Link to the pupil entry form, or leave empty to use the built-in form]
  gallery: [
    { src: "/images/betty-portrait.jpg", alt: "Betty Campbell" },
    { src: "/images/betty-with-children.jpg", alt: "Betty Campbell with children" },
    { src: "/images/betty-tiger-bay.jpg", alt: "Tiger Bay" },
    { src: "/images/betty-smiling.jpg", alt: "Betty Campbell smiling" },
    { src: "/images/betty-with-royal-visit.jpg", alt: "Betty Campbell during a royal visit" },
    { src: "/images/betty-archive.jpg", alt: "Archive photo of Betty Campbell" },
    { src: "/images/betty-with-rachel.jpg", alt: "Betty Campbell with her granddaughter Rachel Clarke" },
    { src: "/images/betty-portrait-painting.jpg", alt: "Painted portrait of Betty Campbell" },
  ],
};
