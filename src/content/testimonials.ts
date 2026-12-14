// Quotes used across the site. Named quotes come from the Apex Educate reviews file.
export type Quote = { text: string; name: string; role?: string; tags: ("schools" | "organisations" | "speaking")[] };

export const quotes: Quote[] = [
  { text: "The course with Rachel was really thought provoking. It has changed my whole outlook, not only professionally but personally.", name: "L Gillingham", role: "Cogan Primary School", tags: ["schools"] },
  { text: "Rachel created a safe and supportive space for us to critically reflect on our practice and challenge ourselves to step outside our comfort zones.", name: "Sean Howe", role: "Curriculum Lead, Ysgol Gymraeg Dewi Sant", tags: ["schools"] },
  { text: "Rachel challenged our thinking and encouraged us to get comfortable with the discomfort.", name: "Paul Evans", role: "WJEC", tags: ["organisations", "speaking"] },
  { text: "It's absolutely contributing towards a far more open culture amongst our team and a bravery in conversation but also challenge.", name: "Cheska Tyler", role: "Headteacher, Cherry Tree Primary School", tags: ["schools"] },
  { text: "Your deep knowledge, compassionate approach and skill in navigating complex and sometimes uncomfortable topics helped us confront our own assumptions.", name: "Dan Bennett", role: "Cogan Primary School", tags: ["schools"] },
  { text: "Rachel was a very engaging and thought-provoking facilitator. I found the sessions to be challenging and humbling too.", name: "Estyn", tags: ["organisations", "speaking"] },
  { text: "I opened my eyes, saw it and I can't unsee it now.", name: "Professional learning participant", role: "2024", tags: ["schools", "organisations"] },
];
