// Where the numbers came from. Every line here is taken from the CV in /public
// (Youssf-Hazem-CV.pdf), so the site and the CV say the same thing.

export type Role = {
  when: string;
  org: string;
  title: string;
  /** what happened there, with the number if there is one */
  note: string;
  /** the same thing as the end of a sentence that starts "In the past, I" */
  did: string;
  /** years only, for a margin */
  years: string;
};

export const ROLES: Role[] = [
  {
    when: "2026 to now",
    org: "Revibe",
    title: "Data analyst specialist, and GenAI engineer since August",
    note: "Dashboards and KPI reporting, then retrieval pipelines, prompts and guardrails",
    did: "",
    years: "2026",
  },
  {
    when: "Mar to Jun 2026",
    org: "Shiny Smile Veneers",
    title: "Operations analyst",
    note: "Read 30,000 customer conversations (100,000 emails) to find what kept going wrong",
    did: "read 30,000 customer conversations at Shiny Smile Veneers, 100,000 emails in all, to find what kept going wrong",
    years: "2026",
  },
  {
    when: "Nov 2025 to Feb 2026",
    org: "Shiny Smile Veneers",
    title: "Customer operations specialist",
    note: "Built an agent workflow extension that cut ticket time from 5 minutes to between 2 and 4, about $2,700 a month for a team of 20",
    did: "built a workflow extension for the support agents there, which cut a ticket from 5 minutes to between 2 and 4, about $2,700 a month across a team of 20",
    years: "2025 to 2026",
  },
  {
    when: "Feb to Aug 2025",
    org: "IntouchCX",
    title: "Support engineer",
    note: "iCloud, iOS and macOS cases. 93% CSAT and the lowest handle time in a team of 15",
    did: "handled iCloud, iOS and macOS cases at IntouchCX, at 93% CSAT and the lowest handle time in a team of 15",
    years: "2025",
  },
  {
    when: "2020 to 2022",
    org: "VOIS",
    title: "Technical advisor, then subject matter expert",
    note: "Broadband support for UK customers. Promoted after the first year",
    did: "supported UK broadband customers at VOIS, and was promoted to subject matter expert after the first year",
    years: "2020 to 2022",
  },
];

export const EDUCATION = "BSc in Management Information Systems, Thebes Academy, 2023";

export type Figure = {
  value: string;
  unit: string;
  note: string;
  dots: { total: number; solid?: number; unit: string; label: string };
};

export const FIGURES: Figure[] = [
  {
    value: "$2,700",
    unit: "saved a month",
    note: "An agent workflow extension that cut ticket time from 5 minutes to between 2 and 4, for 20 agents",
    dots: { total: 27, unit: "$100 a month", label: "27 dots, one for every $100 saved a month" },
  },
  {
    value: "30,000",
    unit: "conversations read",
    note: "100,000 support emails at Shiny Smile Veneers, analysed for what kept going wrong",
    dots: { total: 300, unit: "100 conversations", label: "300 dots, one for every 100 conversations" },
  },
  {
    value: "93%",
    unit: "CSAT",
    note: "As a support engineer at IntouchCX, with the lowest handle time in a team of 15",
    dots: { total: 100, solid: 93, unit: "1 customer in 100", label: "93 of 100 dots are solid" },
  },
  {
    value: "95.3%",
    unit: "of AI tags right",
    note: "2,000 support tickets tagged by an LLM and scored against the real labels, for $0.14 per 1,000",
    dots: { total: 1000, solid: 953, unit: "2 tickets", label: "953 of 1,000 dots are solid" },
  },
];
