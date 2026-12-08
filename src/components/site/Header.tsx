import Link from "next/link";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";

// Text only, and it scrolls away with the page: the logo, the name in both scripts, what I do, three links.
export default function Header({ home = false }: { home?: boolean }) {
  const name = (
    <span className="inline-flex items-center gap-2.5">
      <Logo className="h-6 w-6 shrink-0" />
      <span>{SITE.name}</span>
      <span lang="ar" dir="rtl" className="hidden font-[family-name:var(--arabic)] text-[color:var(--muted)] sm:inline">
        يوسف حازم
      </span>
    </span>
  );
  return (
    <header className="gutter absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-6 py-6 text-[15px]">
      <p className="flex min-w-0 items-center gap-x-6">
        {home ? name : <Link href="/">{name}</Link>}
        <span className="hidden text-[color:var(--muted)] lg:inline">{SITE.role}, Cairo</span>
      </p>
      <nav className="flex shrink-0 gap-5 text-[color:var(--muted)] sm:gap-6">
        <Link href="/#work" className="transition-colors duration-150 hover:text-[color:var(--ink)]">
          Work
        </Link>
        <a href={SITE.cv} className="transition-colors duration-150 hover:text-[color:var(--ink)]">
          CV
        </a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[color:var(--ink)]">
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
