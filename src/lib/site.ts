// Central site config. The canonical host for OG tags, sitemap and robots is the
// Cloudflare Pages domain; set NEXT_PUBLIC_SITE_URL only when a custom domain replaces it.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://youssfhazem.pages.dev";

export const SITE = {
  name: "Youssf Hazem",
  role: "Data analyst and GenAI engineer",
  tagline: "Data analyst and GenAI engineer in Cairo. I analyse the data, design the interface and build the product.",
  // who is talking, in two sentences. Every page layout opens with some form of this.
  intro: "I answered customer support tickets before I analysed them. Now I measure what AI does with them, and design and build the tools around it.",
  location: "Cairo, Egypt",
  email: "youssf.hazem1331@gmail.com",
  whatsapp: "https://wa.me/201069237525",
  linkedin: "https://www.linkedin.com/in/youssfhazem12211",
  behance: "https://www.behance.net/youssfhazem1221",
  github: "https://github.com/Youssfhazem1221",
  cv: "/Youssf-Hazem-CV.pdf",
} as const;
