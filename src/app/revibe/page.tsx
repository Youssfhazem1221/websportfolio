import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Contact from "@/components/site/Contact";
import BehanceScroll, { type BehanceModule } from "@/components/BehanceScroll";
import { SITE } from "@/lib/site";
import modules from "../../../public/work/revibe-behance/modules.json";

// Revibe Training Hub, an internal tool I built at Revibe. Boards are in Revibe's brand
// (projects/websportfolio/revibe-case in HQ); every screen is from the app's preview mode,
// so all people, emails and decks are sample data.

const title = "Revibe Training Hub — a case study by Youssf Hazem";
const description =
  "An internal training hub for Revibe: trainers upload a deck once, trainees read it as a slideshow, and every page viewed is tracked.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/revibe" },
  openGraph: {
    title,
    description,
    type: "article",
    url: "/revibe",
    siteName: SITE.name,
    locale: "en_US",
    images: [{ url: "/work/revibe-behance/card.webp", width: 1100, height: 1006 }],
  },
  twitter: { card: "summary_large_image", title, description },
};

const ALT: Record<string, string> = {
  "01-hero": "Revibe Training Hub: the trainee home on desktop and phone, on the Revibe gradient",
  "02-finish-a-deck-loop": "Loop: a trainee reaches the last slide, then unlocks the Committed Learner badge",
  "03-overview": "Overview: role, users, stack and year",
  "04-problem": "Three questions trainers couldn't answer, and the three answers the hub gives",
  "05-ux-architecture": "UX architecture: Google sign-in, a role check, then three audiences (trainee, partner, trainer) and the screens each one gets",
  "06-key-flows": "Key flows: the trainee path from a new deck to a certificate, and the trainer path from upload to a better deck",
  "07-trainee-home": "The trainee home with progress on every deck, filters and search",
  "08-viewer": "The deck viewer with page thumbnails and a toolbar",
  "09-phones": "Three phone screens: home, trainer analytics and my learning",
  "10-motivation": "The my learning page with progress, badges and next steps",
  "11-trainer-analytics": "The trainer analytics page with numbers per deck",
  "12-analytics-loop": "Loop: scrolling through the trainer analytics",
  "13-people-and-editor": "The people page and the annotation editor",
  "14-design-system": "Revibe's design system: gradient, colours, Montserrat, pills and a progress bar",
  "15-under-the-hood": "Under the hood: Next.js 16, Firebase, Supabase Storage, PDF.js and preview mode",
  "16-closing": "Thanks board: all people and decks shown are sample data",
};

export default function RevibeCaseStudy() {
  return (
    <>
      <Header />
      <main>
        <BehanceScroll
          eyebrow="Case study, Internal tool at Revibe, 2026"
          title="Revibe Training Hub"
          lede="An internal training hub I designed and built for Revibe's teams, from the UX architecture to the code. Trainers upload a deck once, trainees read it as a clean slideshow on desktop or phone, and every page they view is tracked. Ratings, badges and certificates keep people moving, and analytics show trainers where the gaps are. Every person and deck shown is sample data."
          links={[]}
          img="/work/revibe-behance"
          media="/media/revibe-behance"
          modules={modules as BehanceModule[]}
          bg="#FFFFFF"
          alt={(n) => ALT[n] ?? "Revibe Training Hub case study board"}
        />
      </main>
      <Contact />
    </>
  );
}
