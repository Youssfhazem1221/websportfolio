"use client";

// The 2,000 messages as a full-screen instrument: sort them, point at one, drag a box around a few.
// Under the dots, one sentence says what the current sort shows.

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import DotCanvas, { type DotCanvasHandle } from "./dots/DotCanvas";
import Readout, { Credit, XRAY } from "./dots/Readout";
import SortTabs from "./dots/SortTabs";
import { FINDINGS, RUN, VIEWS, type Picked, type Row } from "./dots/data";

type Props = {
  /** a sentence or two above the headline: who is showing you this, and why */
  intro?: ReactNode;
  /** the fixed first half of the headline; the second half follows the sort */
  lead?: ReactNode;
  /** the page's main heading, or a section heading further down a page */
  heading?: "h1" | "h2";
  /** the first paint drops the dots in */
  arrive?: boolean;
  /** while it is on screen and nobody has touched it, it steps through the sorts by itself */
  autoplay?: boolean;
  className?: string;
};

export default function SortedHero({
  intro,
  lead = "2,000 support messages,",
  heading: Heading = "h1",
  arrive = true,
  autoplay = false,
  className = "min-h-[100svh] pb-6 pt-24 md:pt-28",
}: Props) {
  const dots = useRef<DotCanvasHandle>(null);
  const [v, setV] = useState(0);
  const [row, setRow] = useState<Row | null>(null);
  const [picked, setPicked] = useState<Picked | null>(null);
  const view = VIEWS[v];
  const section = useRef<HTMLElement>(null);
  // what the visitor is doing, for the autoplay to read: chosen a sort, or holding a dot or a group
  const hands = useRef({ chose: false, busy: false });
  useEffect(() => {
    hands.current.busy = row !== null || picked !== null;
  });

  const clear = useCallback(() => dots.current?.clear(), []);
  const choose = useCallback((i: number) => {
    hands.current.chose = true;
    setV(i);
  }, []);

  // Until somebody picks a sort, the dots show what the tabs do: one sort after another,
  // only while the section is on screen, and never while a dot or a group is being read.
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const h = hands.current;
    let timer = 0;
    const next = () => {
      if (h.chose) return;
      if (!h.busy && !document.hidden) setV((x) => (x + 1) % VIEWS.length);
      timer = window.setTimeout(next, 3600);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting && !h.chose) timer = window.setTimeout(next, 1800);
      },
      { threshold: 0.5 }
    );
    io.observe(section.current!);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [autoplay]);

  // Escape lets go of the picked group
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("[role=dialog]")) clear();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [clear]);

  return (
    <section ref={section} className={`gutter flex flex-col ${className}`}>
      {intro && <p className="mb-6 max-w-[62ch] text-[15px] leading-relaxed text-[color:var(--muted)] md:mb-8 md:text-[17px]">{intro}</p>}
      <Heading className="min-h-[3.12em] max-w-[24ch] text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] sm:min-h-[2.08em]">
        {lead}{" "}
        <span key={v} className="text-[color:var(--muted)]">
          {view.tail.split(" ").map((w, i) => (
            <span key={i} className="word" style={{ animationDelay: `${i * 28}ms` }}>
              {w}&nbsp;
            </span>
          ))}
        </span>
      </Heading>

      <SortTabs value={v} onChange={choose} hotkeys className="mt-8" />

      <DotCanvas
        ref={dots}
        view={v}
        arrive={arrive}
        onHover={setRow}
        onPicked={setPicked}
        label={`2,000 support messages, ${view.tail}`}
        className="mt-8 min-h-[460px] flex-1 sm:min-h-[280px]"
      />

      <div className="mt-4 flex min-h-[5.5rem] flex-col justify-between gap-3 border-t border-[color:var(--line)] pt-3 sm:min-h-11 sm:flex-row sm:items-start sm:gap-6">
        <Readout
          row={row}
          picked={picked}
          onClear={clear}
          className="min-w-0"
          idle={
            <>
              <span key={v} className="fade text-[color:var(--ink)]">
                {FINDINGS[v]}.
              </span>{" "}
              <span className="sm:hidden">Tap a dot to read it</span>
              <span className="hidden sm:inline">Point at a dot to read it, or drag a box around a few</span>
            </>
          }
        />
        <a href={XRAY} target="_blank" rel="noopener noreferrer" className="link shrink-0 self-start text-[13px]">
          Support Inbox X-ray
        </a>
      </div>
      <p className="mt-2 text-[12px] leading-snug text-[color:var(--muted)]">
        One dot is one message from <Credit />. {`${RUN.model} tagged them and I scored every tag against the dataset's own labels`}
      </p>
    </section>
  );
}
