import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BehanceScroll, { type BehanceModule } from "@/components/BehanceScroll";
import { SITE } from "@/lib/site";
import modules from "../../../public/work/waraqa-behance/modules.json";

// Waraqa case study, the same boards and loops as the Behance pack (projects/waraqa/behance in HQ).
// Screens are from the fixed store (live on waraqa.art since 30 Oct 2026) on a test backend:
// an invented customer, sample CRM data, no real orders.

const title = "Waraqa — a case study by Youssf Hazem";
const description =
  "Waraqa is my sketchbook store in Egypt, built to read right to left or left to right, phone first and paid in cash on delivery.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/waraqa" },
  openGraph: {
    title,
    description,
    type: "article",
    url: "/waraqa",
    siteName: SITE.name,
    locale: "en_US",
    images: [{ url: "/work/waraqa-behance/01-hero.webp", width: 1400, height: 1898 }],
  },
  twitter: { card: "summary_large_image", title, description },
};

const ALT: Record<string, string> = {
  "01-hero": "Waraqa, a bilingual sketchbook store",
  "02-opening-loop": "Loop: opening the Waraqa store",
  "03-overview": "Overview of the Waraqa project",
  "04-buying-problem": "The problem: buying a sketchbook online in Egypt",
  "05-the-audit": "The audit of every screen in Arabic and English, on phone and desktop",
  "06-before-after": "Before and after pairs of the fixes",
  "07-brand-system": "Waraqa's brand system",
  "08-two-directions": "The store in two directions, right to left and left to right",
  "09-language-switch-loop": "Loop: switching the store between Arabic and English",
  "10-shop-filters-loop": "Loop: filtering the shop",
  "11-product-page": "The product page",
  "12-paper-guide-loop": "Loop: the paper guide",
  "13-bag-checkout": "The bag and the cash-on-delivery checkout",
  "14-checkout-loop": "Loop: a full checkout on a phone, with sample details",
  "15-receipt-moment": "The order confirmation",
  "16-phone-set": "Store screens on phones",
  "17-desktop-set": "Store screens on desktop",
  "18-crm": "The CRM behind the store, with sample data",
  "19-crm-loop": "Loop: working an order in the CRM, with sample data",
  "20-real-world": "The real sketchbooks",
  "21-not-found-loop": "Loop: the page-not-found screen",
  "22-closing": "Closing board",
};

export default function WaraqaCaseStudy() {
  return (
    <>
      <Nav base="/" />
      <main>
        <BehanceScroll
          eyebrow="Case study · My own store · 2026"
          title={
            <>
              Waraqa <span lang="ar" className="font-sans normal-case">ورقة</span>
            </>
          }
          lede="My sketchbook store, made in Cairo and built to read right to left or left to right. I checked every screen in Arabic and English, on phone and desktop, then reworked the details that make a bilingual store feel native: one digit system per language, mixed-direction text that keeps its order, real Arabic plurals, and a cash-on-delivery checkout."
          links={[
            { label: "Visit waraqa.art", href: "https://waraqa.art" },
            { label: "Store code", href: "https://github.com/Youssfhazem1221/waraqa-store" },
          ]}
          img="/work/waraqa-behance"
          media="/media/waraqa-behance"
          modules={modules as BehanceModule[]}
          bg="#F4EDDF"
          alt={(n) => ALT[n] ?? "Waraqa case study board"}
        />
      </main>
      <Footer />
    </>
  );
}
