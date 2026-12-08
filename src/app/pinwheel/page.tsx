import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Contact from "@/components/site/Contact";
import BehanceScroll, { type BehanceModule } from "@/components/BehanceScroll";
import { SITE } from "@/lib/site";
import modules from "../../../public/work/pinwheel-behance/modules.json";

// Pinwheel (the HQ app, rebranded), the same boards and loops as the Behance pack
// (projects/hq-dashboard/behance-pinwheel in HQ). Every loop is drawn in code, not screen-recorded.

const title = "Pinwheel — a case study by Youssf Hazem";
const description =
  "Pinwheel is a calm AI workspace on plain Markdown files: it reads every note, draws every file as a view, and turns AI answers into changes you approve.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pinwheel" },
  openGraph: {
    title,
    description,
    type: "article",
    url: "/pinwheel",
    siteName: SITE.name,
    locale: "en_US",
    images: [{ url: "/work/pinwheel-behance/01-hero.webp", width: 1400, height: 2018 }],
  },
  twitter: { card: "summary_large_image", title, description },
};

const ALT: Record<string, string> = {
  "01-hero": "Pinwheel: plain files, spun into one calm workspace, with the app home screen",
  "02-opening-film": "Loop: the opening film, the pinwheel spinning up into the app",
  "03-overview": "Overview: role, stack, timeline and what Pinwheel does",
  "04-problem": "The problem Pinwheel solves",
  "05-rebrand": "The rebrand: from a generic dark dashboard called HQ to Pinwheel",
  "06-naming": "Naming: why Pinwheel",
  "07-the-mark": "The mark: the pinwheel logo and how it was drawn",
  "08-colour-and-type": "Colour and type: violet is the field, tangerine is the moment",
  "09-ask-ai": "Loop: asking the AI a question and getting an answer with sources",
  "10-principles": "Pinwheel's design principles",
  "11-ai-proposes-you-apply": "Loop: the AI proposes an edit and you apply it",
  "12-design-system": "The Pinwheel design system: tokens, components and states",
  "13-one-next-done": "Loop: one next step, then done",
  "14-motion": "Motion: the pinwheel only spins while the AI works",
  "15-under-the-hood": "Under the hood: React, Supabase, Gemini and plain Markdown files on GitHub",
  "16-thanks": "Thanks board",
};

export default function PinwheelCaseStudy() {
  return (
    <>
      <Header />
      <main>
        <BehanceScroll
          eyebrow="Case study, Product, brand, UI, 2026"
          title="Pinwheel"
          lede="A calm workspace on top of plain Markdown files in your own GitHub. It reads every note you keep, draws every file as a view, and turns AI answers into changes you approve. I designed and built it in 12 days as the tool I run my own projects with, then rebranded it in a day: violet is the field, tangerine is the moment, and the pinwheel only spins while the AI works."
          links={[{ label: "App code", href: "https://github.com/Youssfhazem1221/hq-app" }]}
          img="/work/pinwheel-behance"
          media="/media/pinwheel-behance"
          modules={modules as BehanceModule[]}
          bg="#5533FA"
          alt={(n) => ALT[n] ?? "Pinwheel case study board"}
        />
      </main>
      <Contact />
    </>
  );
}
