import Link from "next/link";
import { VARIANTS } from "@/components/variants/variants";

export default function Lab() {
  return (
    <main className="gutter mx-auto max-w-[56rem] pt-24">
      <h1 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em]">
        Four layouts, <span className="text-[color:var(--muted)]">same work, same words, same dots</span>
      </h1>
      <ol className="mt-12 border-t border-[color:var(--line)]">
        {VARIANTS.map((x) => (
          <li key={x.href}>
            <Link
              href={x.href}
              className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-6 gap-y-1 border-b border-[color:var(--line)] py-5 transition-colors duration-150 hover:bg-[color:var(--hover)] sm:grid-cols-[2rem_12rem_minmax(0,1fr)]"
            >
              <span className="mono text-[12px] leading-[2.2] text-[color:var(--muted)]">{x.key}</span>
              <span className="text-[20px] font-medium tracking-[-0.01em]">{x.name}</span>
              <span className="col-start-2 text-[15px] leading-[1.9] text-[color:var(--muted)] sm:col-start-3">{x.note}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
