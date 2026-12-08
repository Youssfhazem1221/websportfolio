"use client";

// Layout D. Everything is a table. The work can be filtered by type and sorted by column,
// and every row opens in place. The first row holds the dots.

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import Segments from "@/components/site/Segments";
import DotCanvas from "@/components/site/dots/DotCanvas";
import Readout, { Credit } from "@/components/site/dots/Readout";
import SortTabs from "@/components/site/dots/SortTabs";
import { FINDINGS, VIEWS, type Row } from "@/components/site/dots/data";
import { EDUCATION, FIGURES, ROLES } from "@/data/career";
import type { Project } from "@/data/projects";
import { KINDS, WORK, type Work } from "@/data/work";

type SortKey = "order" | "name" | "year";
type Sort = { key: SortKey; dir: 1 | -1 };

const two = (n: number) => String(n).padStart(2, "0");
const HEAD = "mono text-[12px] text-[color:var(--muted)]";
const COLS =
  "grid items-baseline gap-x-5 grid-cols-[1.75rem_minmax(0,1fr)_2.5rem_0.75rem] md:grid-cols-[2.5rem_minmax(0,1.1fr)_minmax(0,1.6fr)_2.5rem_0.75rem] lg:grid-cols-[2.5rem_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,0.9fr)_8.5rem_2.5rem_0.75rem] md:gap-x-8";

const FILTERS = [
  { label: "All", count: WORK.length },
  ...KINDS.map((k) => ({ label: k, count: WORK.filter((w) => w.kinds.includes(k)).length })),
];

const TOOLS = [
  { title: "Data", items: "Analysis, visualisation, dashboards and KPIs, SQL, Google Sheets, LLM workflows" },
  { title: "Design", items: "UI and UX, Figma, Adobe XD, Photoshop, branding and identity, prototyping" },
  { title: "Build", items: "HTML, CSS, JavaScript, React, Next.js" },
];

// The dots, small, inside the row for the project they come from
function Dots() {
  const [v, setV] = useState(0);
  const [row, setRow] = useState<Row | null>(null);
  return (
    <div>
      <SortTabs value={v} onChange={setV} className="text-[14px]" />
      <DotCanvas
        view={v}
        interactive="hover"
        arrive
        onHover={setRow}
        label={`2,000 support messages, ${VIEWS[v].tail}`}
        className="mt-4 h-[400px] sm:h-[340px]"
      />
      <Readout
        row={row}
        className="mt-2 min-h-[2.8em] border-t border-[color:var(--line)] pt-2"
        idle={
          <>
            <span key={v} className="fade text-[color:var(--ink)]">
              {FINDINGS[v]}.
            </span>{" "}
            One dot is one message from <Credit />
          </>
        }
      />
    </div>
  );
}

function Detail({ w, open, onScreens }: { w: Work; open: boolean; onScreens: (p: Project) => void }) {
  const words = (
    <div className="max-w-[56ch]">
      <p className="text-[15px] leading-relaxed">{w.did}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--muted)]">{w.proof}</p>
      <p className="mono mt-4 text-[12px] text-[color:var(--muted)] lg:hidden">
        {w.role} / {w.kinds.join(", ")}
      </p>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        {w.project && (
          <button className="link press cursor-pointer" onClick={() => onScreens(w.project!)} aria-haspopup="dialog">
            See the {w.project.images.length} boards
          </button>
        )}
        {w.links.map((l) => (
          <a key={l.href} href={l.href} className="link" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {l.label}
          </a>
        ))}
      </p>
    </div>
  );

  return (
    <div className="grid gap-x-10 gap-y-6 pb-8 pt-2 md:pl-[4.5rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      {words}
      {w.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={w.image}
          alt={`${w.name}: ${w.what.toLowerCase()}`}
          loading="lazy"
          decoding="async"
          className={`aspect-[16/10] w-full rounded-[4px] border border-[color:var(--line)] object-cover ${w.crop === "top" ? "object-top" : ""}`}
        />
      ) : (
        // the dots are only drawn while the row is open
        open && <Dots />
      )}
    </div>
  );
}

export default function Ledger({ updated }: { updated: string }) {
  const [kind, setKind] = useState(0);
  const [sort, setSort] = useState<Sort>({ key: "order", dir: 1 });
  const [open, setOpen] = useState<string | null>(WORK[0].slug);
  const [screens, setScreens] = useState<Project | null>(null);

  const rows = useMemo(() => {
    const list = WORK.map((w, n) => ({ w, n })).filter(({ w }) => kind === 0 || w.kinds.includes(KINDS[kind - 1]));
    const by: Record<SortKey, (a: (typeof list)[number], b: (typeof list)[number]) => number> = {
      order: (a, b) => a.n - b.n,
      name: (a, b) => a.w.name.localeCompare(b.w.name),
      year: (a, b) => a.w.year - b.w.year || b.n - a.n,
    };
    return list.sort((a, b) => by[sort.key](a, b) * sort.dir);
  }, [kind, sort]);

  // Rows slide to their new places instead of jumping (first, last, invert, play).
  // Where each row is gets written down just before the order changes.
  const body = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, number> | null>(null);
  const remember = () => {
    const m = new Map<string, number>();
    body.current!.querySelectorAll<HTMLElement>("[data-row]").forEach((el) => m.set(el.dataset.row!, el.getBoundingClientRect().top));
    before.current = m;
  };
  useLayoutEffect(() => {
    const was = before.current;
    before.current = null;
    if (!was || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    body.current!.querySelectorAll<HTMLElement>("[data-row]").forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      const from = was.get(el.dataset.row!);
      if (from === undefined) return;
      const dy = from - el.getBoundingClientRect().top;
      if (dy) el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(0.2,0.8,0.2,1)" });
    });
  }, [rows]);

  const sortBy = (key: SortKey) => {
    remember();
    // a first click on Year shows the newest first; the other columns start ascending
    setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: key === "year" ? -1 : 1 }));
  };
  const aria = (key: SortKey) => (sort.key !== key ? "none" : sort.dir === 1 ? "ascending" : "descending");
  const arrow = (key: SortKey) => (
    <span aria-hidden className={`transition-opacity duration-150 ${sort.key === key ? "text-[color:var(--ink)]" : "opacity-0 group-hover:opacity-60"}`}>
      {sort.key === key && sort.dir === -1 ? "↓" : "↑"}
    </span>
  );
  const headButton = "group press flex cursor-pointer items-baseline gap-1 transition-colors duration-150 hover:text-[color:var(--ink)]";

  const said =
    sort.key === "order" ? "in my order" : sort.key === "name" ? (sort.dir === 1 ? "A to Z" : "Z to A") : sort.dir === -1 ? "newest first" : "oldest first";

  return (
    <>
      <section id="work" className="gutter scroll-mt-8 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <Segments
            items={FILTERS}
            value={kind}
            onChange={(k) => {
              remember();
              setKind(k);
            }}
            label="Filter the work by type"
          />
          <p aria-live="polite" className={`${HEAD} pb-2`}>
            {rows.length} of {WORK.length}, {said}
          </p>
        </div>

        <div role="table" aria-label="Work" className="mt-3">
          <div role="rowgroup">
            <div role="row" className={`${COLS} ${HEAD} border-y border-[color:var(--line)] py-2.5`}>
              <span role="columnheader" aria-sort={aria("order")}>
                <button className={headButton} onClick={() => sortBy("order")}>
                  No. {arrow("order")}
                </button>
              </span>
              <span role="columnheader" aria-sort={aria("name")}>
                <button className={headButton} onClick={() => sortBy("name")}>
                  Project {arrow("name")}
                </button>
              </span>
              <span role="columnheader" className="hidden md:block">
                What it is
              </span>
              <span role="columnheader" className="hidden lg:block">
                Role
              </span>
              <span role="columnheader" className="hidden lg:block">
                Type
              </span>
              <span role="columnheader" aria-sort={aria("year")}>
                <button className={headButton} onClick={() => sortBy("year")}>
                  Year {arrow("year")}
                </button>
              </span>
              <span />
            </div>
          </div>

          <div
            role="rowgroup"
            ref={body}
            onKeyDown={(e) => {
              // up and down walk the rows
              const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
              if (!step || !(e.target as HTMLElement).matches("[data-open]")) return;
              const all = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[data-open]"));
              const next = all[all.indexOf(e.target as HTMLElement) + step];
              if (next) {
                e.preventDefault();
                next.focus();
              }
            }}
          >
            {rows.map(({ w, n }) => {
              const on = open === w.slug;
              return (
                <div key={w.slug} data-row={w.slug} className="fade border-b border-[color:var(--line)]">
                  <div
                    role="row"
                    onClick={() => setOpen(on ? null : w.slug)}
                    className={`${COLS} cursor-pointer py-4 transition-colors duration-150 hover:bg-[color:var(--hover)]`}
                  >
                    <span role="cell" className={HEAD}>
                      {two(n + 1)}
                    </span>
                    <span role="cell">
                      <button
                        data-open
                        aria-expanded={on}
                        aria-controls={`about-${w.slug}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpen(on ? null : w.slug);
                        }}
                        className="cursor-pointer text-left text-[17px] font-medium leading-snug tracking-[-0.01em]"
                      >
                        {w.name}
                      </button>
                      <span className="mt-0.5 block text-[14px] leading-snug text-[color:var(--muted)] md:hidden">{w.what}</span>
                    </span>
                    <span role="cell" className="hidden text-[15px] text-[color:var(--muted)] md:block">
                      {w.what}
                    </span>
                    <span role="cell" className="hidden text-[15px] text-[color:var(--muted)] lg:block">
                      {w.role}
                    </span>
                    <span role="cell" className={`${HEAD} hidden lg:block`}>
                      {w.kinds.join(", ")}
                    </span>
                    <span role="cell" className={HEAD}>
                      {w.year}
                    </span>
                    <span aria-hidden className={`${HEAD} transition-transform duration-200 ease-[var(--out)] ${on ? "rotate-45 text-[color:var(--ink)]" : ""}`}>
                      +
                    </span>
                  </div>
                  <div role="row" className={`grid transition-[grid-template-rows] duration-300 ease-[var(--out)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div role="cell" id={`about-${w.slug}`} inert={!on} className="min-h-0 overflow-hidden">
                      <Detail w={w} open={on} onScreens={setScreens} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="gutter pb-20">
        <h2 className="text-[15px] text-[color:var(--muted)]">Measured</h2>
        <div role="table" aria-label="Measured results" className="mt-3 border-t border-[color:var(--line)]">
          {FIGURES.map((f) => (
            <div
              role="row"
              key={f.value}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-x-5 gap-y-1 border-b border-[color:var(--line)] py-4 md:grid-cols-[9rem_12rem_minmax(0,1fr)] md:gap-x-8"
            >
              <span role="cell" className="mono text-[22px] leading-none tracking-[-0.02em] md:text-[28px]">
                {f.value}
              </span>
              <span role="cell" className="text-[15px]">
                {f.unit}
              </span>
              <span role="cell" className="col-start-2 text-[15px] text-[color:var(--muted)] md:col-start-3">
                {f.note}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="gutter pb-20">
        <h2 className="text-[15px] text-[color:var(--muted)]">Experience</h2>
        <div role="table" aria-label="Experience" className="mt-3">
          <div role="row" className={`${HEAD} hidden grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)] gap-x-8 border-y border-[color:var(--line)] py-2.5 md:grid`}>
            <span role="columnheader">When</span>
            <span role="columnheader">Role</span>
            <span role="columnheader">What happened</span>
          </div>
          <div className="border-t border-[color:var(--line)] md:border-t-0">
            {ROLES.map((r) => (
              <div
                role="row"
                key={r.when}
                className="grid items-baseline gap-x-8 gap-y-1 border-b border-[color:var(--line)] py-4 text-[15px] md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)]"
              >
                <span role="cell" className={HEAD}>
                  {r.when}
                </span>
                <span role="cell">
                  {r.title}, <span className="whitespace-nowrap">{r.org}</span>
                </span>
                <span role="cell" className="text-[color:var(--muted)]">
                  {r.note}
                </span>
              </div>
            ))}
            <div role="row" className="grid items-baseline gap-x-8 gap-y-1 border-b border-[color:var(--line)] py-4 text-[15px] md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)]">
              <span role="cell" className={HEAD}>
                2019 to 2023
              </span>
              <span role="cell">{EDUCATION.replace(", 2023", "")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="gutter pb-24">
        <h2 className="text-[15px] text-[color:var(--muted)]">Works with</h2>
        <dl className="mt-3 border-t border-[color:var(--line)]">
          {TOOLS.map((t) => (
            <div key={t.title} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-5 border-b border-[color:var(--line)] py-4 text-[15px] md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-8">
              <dt>{t.title}</dt>
              <dd className="text-[color:var(--muted)]">{t.items}</dd>
            </div>
          ))}
        </dl>
        <p className={`${HEAD} mt-6`}>Updated {updated}</p>
      </section>

      <ProjectModal project={screens} onClose={() => setScreens(null)} />
    </>
  );
}
