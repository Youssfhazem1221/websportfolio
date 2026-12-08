import CountUp from "./CountUp";
import DotCount from "./DotCount";
import Rise from "./Rise";
import { EDUCATION, FIGURES, ROLES } from "@/data/career";

// Numbers first, then where they came from. No cards: hairlines, and every figure
// is also drawn as dots, the same way the hero draws messages.

const TOOLS = [
  { title: "Data", items: "Analysis, visualisation, dashboards and KPIs, SQL, Google Sheets, LLM workflows" },
  { title: "Design", items: "UI and UX, Figma, Adobe XD, Photoshop, branding and identity, prototyping" },
  { title: "Build", items: "HTML, CSS, JavaScript, React, Next.js" },
];

export function Figures() {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
      {FIGURES.map((f, i) => (
        <Rise key={f.value} delay={i * 70} className="border-t border-[color:var(--line)] pt-3">
          <dt className="text-[13px] text-[color:var(--muted)]">{f.unit}</dt>
          <dd>
            <span className="mt-1 block text-[clamp(2rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.03em] tabular-nums">
              <CountUp value={f.value} />
            </span>
            <span className="mt-3 block min-h-[3.9em] max-w-[32ch] text-[14px] leading-snug text-[color:var(--muted)]">{f.note}</span>
            <span className="mt-4 block [--step:5px] sm:[--step:6px] xl:[--step:8px]">
              <DotCount {...f.dots} />
            </span>
          </dd>
        </Rise>
      ))}
    </dl>
  );
}

export function Experience() {
  return (
    <ol className="border-t border-[color:var(--line)]">
      {ROLES.map((r) => (
        <li
          key={r.when}
          className="grid gap-x-8 gap-y-1 border-b border-[color:var(--line)] py-4 text-[15px] sm:grid-cols-[9.5rem_minmax(0,1fr)_minmax(0,1.2fr)]"
        >
          <span className="mono text-[12px] leading-[1.9] text-[color:var(--muted)]">{r.when}</span>
          <span>
            {r.title}, <span className="whitespace-nowrap">{r.org}</span>
          </span>
          <span className="text-[color:var(--muted)]">{r.note}</span>
        </li>
      ))}
      <li className="grid gap-x-8 gap-y-1 border-b border-[color:var(--line)] py-4 text-[15px] sm:grid-cols-[9.5rem_minmax(0,1fr)]">
        <span className="mono text-[12px] leading-[1.9] text-[color:var(--muted)]">2019 to 2023</span>
        <span>{EDUCATION.replace(", 2023", "")}</span>
      </li>
    </ol>
  );
}

export function Tools() {
  return (
    <dl className="border-t border-[color:var(--line)]">
      {TOOLS.map((t) => (
        <div key={t.title} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-8 border-b border-[color:var(--line)] py-4 text-[15px]">
          <dt>{t.title}</dt>
          <dd className="text-[color:var(--muted)]">{t.items}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function About() {
  return (
    <section id="about" className="gutter scroll-mt-8 pb-24">
      <h2 className="text-[15px] text-[color:var(--muted)]">About</h2>
      <div className="mt-4 border-t border-[color:var(--line)]" />
      <p className="max-w-[30ch] pt-8 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] md:max-w-[34ch]">
        I read the data, design the answer and build it.{" "}
        <span className="text-[color:var(--muted)]">I worked in customer support before I analysed it, so I know what the data is about.</span>
      </p>

      <div className="mt-16">
        <Figures />
      </div>

      <div className="mt-20 grid gap-x-8 gap-y-16 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <div>
          <h3 className="text-[15px] text-[color:var(--muted)]">Experience</h3>
          <div className="mt-4">
            <Experience />
          </div>
        </div>
        <div>
          <h3 className="text-[15px] text-[color:var(--muted)]">Works with</h3>
          <div className="mt-4">
            <Tools />
          </div>
        </div>
      </div>
    </section>
  );
}
