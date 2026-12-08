// One list of the work, written once and shown by every page layout.
// Each entry says what the thing is, what I did, and where it stands. No adjectives.

import { PROJECTS, type Project } from "./projects";
import { SHIPPED } from "./shipped";

export type Kind = "Data" | "AI" | "Build" | "Design";
export const KINDS: Kind[] = ["Data", "AI", "Build", "Design"];

export type Work = {
  slug: string;
  name: string;
  /** what it is, in a few words */
  what: string;
  /** what I did */
  did: string;
  /** where it stands, or the measured result */
  proof: string;
  role: string;
  year: number;
  kinds: Kind[];
  image?: string;
  /** which part of the image survives a crop */
  crop?: "top" | "center";
  /** where the row goes: a page here, or a site elsewhere */
  href?: string;
  links: { label: string; href: string }[];
  /** design case studies open their screens in place */
  project?: Project;
};

const shipped = (slug: string) => SHIPPED.find((s) => s.slug === slug)!;
const project = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

export const WORK: Work[] = [
  {
    slug: "xray",
    name: "Support Inbox X-ray",
    what: "A support inbox audit, with the AI's accuracy measured",
    did: "Tagged 2,000 public support tickets with an LLM for topic, urgency and whether a bot could answer, then scored every tag against the dataset's own labels.",
    proof: "95.3% of tags right, for $0.14 per 1,000 tickets. The report and the code are public.",
    role: "Data, evaluation, build",
    year: 2026,
    kinds: ["Data", "AI", "Build"],
    href: "https://support-inbox-xray.pages.dev",
    links: [
      { label: "Read the report", href: "https://support-inbox-xray.pages.dev" },
      { label: "Code", href: "https://github.com/Youssfhazem1221/support-inbox-xray" },
    ],
  },
  {
    slug: "waraqa",
    name: "Waraqa",
    what: "A bilingual store for my own sketchbook brand",
    did: "Built the English and Arabic store on Next.js and Cloudflare Workers, with Google Sheets as the backend and WhatsApp for order confirmation. A separate CRM runs orders, stock and unit economics.",
    proof: "Live at waraqa.art, selling across Egypt, cash on delivery.",
    role: "Founder, design, build",
    year: 2026,
    kinds: ["Build", "Design"],
    image: shipped("waraqa").image.src,
    crop: "top",
    href: "/waraqa",
    links: [
      { label: "Case study", href: "/waraqa" },
      { label: "waraqa.art", href: "https://waraqa.art" },
      { label: "Store code", href: "https://github.com/Youssfhazem1221/waraqa-store" },
      { label: "CRM code", href: "https://github.com/Youssfhazem1221/waraqacrm" },
    ],
  },
  {
    slug: "pinwheel",
    name: "Pinwheel",
    what: "An AI workspace on plain Markdown files",
    did: "Designed and built it in 12 days as the tool I run my own projects with. It reads every note in a GitHub repo, draws each file as a view, and turns AI answers into changes I approve. Then I drew its brand in a day.",
    proof: "I run my projects on it. The case study and the code are public.",
    role: "Product, brand, build",
    year: 2026,
    kinds: ["AI", "Design", "Build"],
    image: shipped("pinwheel").image.src,
    crop: "top",
    href: "/pinwheel",
    links: [
      { label: "Case study", href: "/pinwheel" },
      { label: "Code", href: "https://github.com/Youssfhazem1221/hq-app" },
    ],
  },
  {
    slug: "revibe-training",
    name: "Revibe Training Hub",
    what: "Training decks you can track page by page",
    did: "Built for Revibe's teams. A trainer uploads a PDF or PowerPoint once, trainees read it as slides on desktop or phone, and every page viewed is saved.",
    proof: "Trainers see who finished and the page where people stop.",
    role: "Design, build",
    year: 2026,
    kinds: ["Build", "Design"],
    image: shipped("revibe-training").image.src,
    crop: "top",
    href: "/revibe",
    links: [{ label: "Case study", href: "/revibe" }],
  },
  {
    slug: "minibus",
    name: "MiniBus Egypt",
    what: "A route finder for Cairo's microbuses",
    did: "Collected the transit data, including line data that only existed as government PDFs, and structured it into a searchable app in Arabic.",
    proof: "Live at busmasr.pages.dev.",
    role: "Data, design, build",
    year: 2026,
    kinds: ["Data", "Build"],
    image: shipped("minibus").image.src,
    crop: "top",
    href: "https://busmasr.pages.dev/",
    links: [{ label: "busmasr.pages.dev", href: "https://busmasr.pages.dev/" }],
  },
  {
    slug: "doctor",
    name: "HealLink",
    what: "A concept app for booking a doctor",
    did: "Researched how patients book care, then designed the flow from finding the right doctor to a confirmed appointment.",
    proof: "14 boards: research, flows, interface.",
    role: "UX research, UI",
    year: 2025,
    kinds: ["Design"],
    image: project("doctor").cover,
    links: [{ label: "Behance", href: project("doctor").behance }],
    project: project("doctor"),
  },
  {
    slug: "cib",
    name: "CIB Mobile Banking",
    what: "A redesign of a mobile banking app",
    did: "Audited the app, then rebuilt the hierarchy around what people do most: check a balance, send money, pay a bill.",
    proof: "19 boards: audit, design system, screens.",
    role: "UX audit, UI",
    year: 2025,
    kinds: ["Design"],
    image: project("cib").cover,
    links: [{ label: "Behance", href: project("cib").behance }],
    project: project("cib"),
  },
  {
    slug: "netlink",
    name: "Netlink",
    what: "A logo and identity concept",
    did: "Drew the mark for a connectivity brand, then carried it through colour, type and applications.",
    proof: "10 boards: mark, system, applications.",
    role: "Logo, identity",
    year: 2024,
    kinds: ["Design"],
    image: project("netlink").cover,
    links: [{ label: "Behance", href: project("netlink").behance }],
    project: project("netlink"),
  },
];
