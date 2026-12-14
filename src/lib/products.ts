// Everything that can be bought on the site, with prices in pence before VAT.
// These are the public website prices. Change a price here and checkout follows.

export type Plan = {
  id: string;
  name: string;
  summary: string;
  price: number; // pence, before VAT
  interval: "year" | "once";
  seats: number;
  buyOnline: boolean; // false = "request an invoice" only
  perSeat?: boolean; // price is per participant (quantity chosen at checkout)
};

export type Product = {
  id: string;
  name: string;
  shortName: string;
  kind: string;
  page: string; // public product page
  memberPage: string; // where buyers land in the member area
  includes: string[];
  plans: Plan[];
};

export const products: Product[] = [
  {
    id: "lca",
    name: "Learn, Challenge, Apply",
    shortName: "LCA",
    kind: "Online course",
    page: "/learn-challenge-apply",
    memberPage: "/learning/learn-challenge-apply",
    includes: ["The full course: Learn, Challenge and Apply", "Tasks, quizzes and audits saved to your account", "Instant access after payment"],
    plans: [
      { id: "individual", name: "Individual plan", summary: "One learner · 12 months", price: 35000, interval: "year", seats: 1, buyOnline: true },
      { id: "small", name: "Small team", summary: "Up to 50 people · 12 months", price: 150000, interval: "year", seats: 50, buyOnline: false },
      { id: "medium", name: "Medium team", summary: "51 to 100 people · 12 months", price: 275000, interval: "year", seats: 100, buyOnline: false },
      { id: "large", name: "Large team", summary: "101 to 150 people · 12 months", price: 375000, interval: "year", seats: 150, buyOnline: false },
      { id: "institution", name: "Whole organisation", summary: "150+ people · 12 months", price: 500000, interval: "year", seats: 1000, buyOnline: false },
    ],
  },
  {
    id: "toolkit",
    name: "Inclusive Classroom Toolkit",
    shortName: "Toolkit",
    kind: "Curriculum toolkit",
    page: "/inclusive-classroom-toolkit",
    memberPage: "/learning/inclusive-classroom-toolkit",
    includes: ["All four stages, in English and Welsh", "All staff at your school can use it", "Lifetime access"],
    plans: [
      { id: "single", name: "One school", summary: "Single site · lifetime access", price: 130000, interval: "once", seats: 1, buyOnline: true },
      { id: "ten", name: "Trusts and local authorities", summary: "Up to 10 sites · lifetime access", price: 1000000, interval: "once", seats: 10, buyOnline: true },
      { id: "twenty", name: "Larger networks", summary: "Up to 20 sites · lifetime access", price: 1800000, interval: "once", seats: 20, buyOnline: true },
    ],
  },
  {
    id: "hri",
    name: "Handling Racist Incidents",
    shortName: "HRI",
    kind: "Toolkit",
    page: "/handling-racist-incidents",
    memberPage: "/learning/handling-racist-incidents",
    includes: ["Guidance for staff, pupils and parents", "English and Welsh versions", "12 months' access"],
    plans: [
      { id: "participant", name: "Per participant", summary: "12 months · per participant", price: 49500, interval: "year", seats: 1, buyOnline: true, perSeat: true },
    ],
  },
  {
    id: "betty",
    name: "Betty Campbell's Pathway",
    shortName: "Betty",
    kind: "Classroom resource",
    page: "/betty-campbells-pathway",
    memberPage: "/learning/betty-campbells-pathway",
    includes: ["The interactive pathway", "How-to video and pupil entry form", "12 months' access for your school"],
    plans: [
      { id: "small", name: "Small school", summary: "Up to 150 pupils · 12 months", price: 29500, interval: "year", seats: 1, buyOnline: true },
      { id: "medium", name: "Medium school", summary: "151 to 300 pupils · 12 months", price: 49500, interval: "year", seats: 1, buyOnline: true },
      { id: "large", name: "Large school", summary: "301 to 500 pupils · 12 months", price: 59500, interval: "year", seats: 1, buyOnline: true },
    ],
  },
  {
    id: "equilead",
    name: "EquiLead Programme",
    shortName: "EquiLead",
    kind: "School leaders",
    page: "/equilead",
    memberPage: "/learning/equilead",
    includes: ["Eleven monthly toolkits", "Cohort discussion space", "Your EquiLead workbook"],
    // EquiLead is joined by conversation, not bought online. Add members with: npm run grant -- email equilead cohort
    plans: [{ id: "cohort", name: "2027 cohort", summary: "11 months", price: 0, interval: "year", seats: 1, buyOnline: false }],
  },
];

export const VAT_RATE = 0.2; // shown on the site; Stripe calculates the real amount

export function findPlan(productId: string, planId: string) {
  const product = products.find((p) => p.id === productId);
  const plan = product?.plans.find((p) => p.id === planId);
  return product && plan ? { product, plan } : null;
}

export function formatPrice(pence: number, opts: { decimals?: boolean } = {}) {
  const decimals = opts.decimals ?? pence % 100 !== 0;
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0 }).format(pence / 100);
}
