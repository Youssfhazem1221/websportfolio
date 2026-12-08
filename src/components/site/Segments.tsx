"use client";

import { useEffect, useRef } from "react";

export type Segment = { label: string; count?: number };

type Props = {
  items: Segment[];
  value: number;
  onChange: (index: number) => void;
  /** what the row of choices is for, read out to screen readers */
  label: string;
  /** number keys jump straight to a choice, from anywhere on the page */
  hotkeys?: boolean;
  className?: string;
};

// A row of text choices with one underline that slides between them.
// The sort tabs on the dots and the filter on the work table are both this.
export default function Segments({ items, value, onChange, label, hotkeys = false, className = "" }: Props) {
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // The underline is moved straight on the element, not through state
  useEffect(() => {
    const el = list.current!;
    const place = () => {
      const tab = el.querySelectorAll<HTMLElement>("[role=tab]")[value];
      const b = bar.current;
      if (!tab || !b) return;
      b.style.width = `${tab.offsetWidth}px`;
      b.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop + tab.offsetHeight - 1}px)`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, [value, items.length]);

  useEffect(() => {
    if (!hotkeys) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector("[role=dialog]")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= items.length) onChange(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkeys, onChange, items.length]);

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={label}
      className={`relative flex flex-wrap gap-x-6 gap-y-1 text-[15px] ${className}`}
      onKeyDown={(e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        const next = (value + step + items.length) % items.length;
        onChange(next);
        e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
      }}
    >
      {items.map((x, i) => (
        <button
          key={x.label}
          role="tab"
          aria-selected={i === value}
          tabIndex={i === value ? 0 : -1}
          onClick={() => onChange(i)}
          className={`press flex min-h-9 cursor-pointer select-none items-baseline gap-2 py-1.5 transition-colors duration-150 ${
            i === value ? "text-[color:var(--ink)]" : "text-[color:var(--muted)] hover:text-[color:var(--ink)]"
          }`}
        >
          {hotkeys && <span className="mono hidden text-[12px] text-[color:var(--muted)] md:inline">{i + 1}</span>}
          {x.label}
          {x.count !== undefined && <span className="mono text-[12px] text-[color:var(--muted)]">{x.count}</span>}
        </button>
      ))}
      <span ref={bar} aria-hidden className="tab-bar" />
    </div>
  );
}
