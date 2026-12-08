import CopyRow from "./CopyRow";
import Rise from "./Rise";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";

const LINKS = [
  { label: "WhatsApp", value: "010 6923 7525", href: SITE.whatsapp },
  { label: "LinkedIn", value: "youssfhazem12211", href: SITE.linkedin },
  { label: "GitHub", value: "Youssfhazem1221", href: SITE.github },
  { label: "Behance", value: "youssfhazem1221", href: SITE.behance },
  { label: "CV", value: "PDF", href: SITE.cv },
];

// The page ends on the question and the ways to answer it. No footer bar after it.
export default function Contact() {
  return (
    <footer id="contact" className="gutter scroll-mt-8 pb-10">
      <h2 className="text-[15px] text-[color:var(--muted)]">Contact</h2>
      <div className="mt-4 grid gap-x-8 gap-y-10 border-t border-[color:var(--line)] pt-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Rise as="p" className="max-w-[20ch] text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]">
          Have data that should become a product?{" "}
          <span className="text-[color:var(--muted)]">I usually reply within a day</span>
        </Rise>
        <ul className="self-end text-[15px]">
          {LINKS.map((l) => (
            <li key={l.label}>
              {l.label === "LinkedIn" && <CopyRow label="Email" value={SITE.email} />}
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-8 border-b border-[color:var(--line)] py-3 transition-colors duration-150 first:border-t hover:bg-[color:var(--hover)]"
              >
                <span>{l.label}</span>
                <span className="mono truncate text-[13px] leading-[1.75] text-[color:var(--muted)]">{l.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-16 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[color:var(--muted)]">
        <Logo className="h-5 w-5 text-[color:var(--ink)]" />
        <span className="text-[color:var(--ink)]">{SITE.name}</span>
        <span lang="ar" dir="rtl" className="font-[family-name:var(--arabic)]">
          يوسف حازم
        </span>
        <span className="mono text-[12px]">
          {SITE.location}, {new Date().getFullYear()}
        </span>
      </p>
    </footer>
  );
}
