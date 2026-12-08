import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

// One family in three cuts: sans for reading, mono for figures and small meta,
// and the Arabic cut for the name, so both scripts are drawn by the same hand
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--mono" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500"], variable: "--arabic" });

const title = "Youssf Hazem, data analyst and GenAI engineer";
const description = SITE.tagline;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["Youssf Hazem", "data analyst", "GenAI engineer", "UI/UX designer", "Cairo", "Egypt", "portfolio"],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/", siteName: SITE.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  description,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  sameAs: [SITE.linkedin, SITE.behance, SITE.github],
  knowsAbout: ["Data Analysis", "Data Visualization", "LLM evaluation", "UI/UX Design", "Front-end Development"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${arabic.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
