"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { VARIANTS } from "./variants";

// Lab only. A bar for flipping between the page layouts while one is being chosen.
// It is drawn inverted on purpose, so it never reads as part of any layout.
export default function Switcher() {
  const path = usePathname();
  return (
    <nav
      aria-label="Page layouts"
      className="mono fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-[8px] bg-[color:var(--ink)] p-1 text-[12px] text-[color:var(--bg)] shadow-[0_6px_24px_rgba(17,17,19,0.18)]"
    >
      <Link href="/lab" className="hidden px-2.5 py-1.5 opacity-60 transition-opacity duration-150 hover:opacity-100 sm:block">
        Layouts
      </Link>
      {VARIANTS.map((x) => {
        const on = path.startsWith(x.href);
        return (
          <Link
            key={x.href}
            href={x.href}
            aria-current={on ? "page" : undefined}
            className={`flex items-baseline gap-1.5 whitespace-nowrap rounded-[5px] px-2.5 py-1.5 transition-colors duration-150 ${
              on ? "bg-[color:var(--bg)] text-[color:var(--ink)]" : "opacity-70 hover:opacity-100"
            }`}
          >
            <span>{x.key}</span>
            <span className={on ? "" : "hidden md:inline"}>{x.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
