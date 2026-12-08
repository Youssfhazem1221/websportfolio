"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** how many dots in all */
  total: number;
  /** how many of them are solid; the rest are drawn faint */
  solid?: number;
  /** what one dot stands for, e.g. "100 emails" */
  unit: string;
  label: string;
};

const COLS = 25;

// A number drawn the way the hero draws messages: one dot per unit, in rows of 25.
// The dots are a CSS background, so a thousand of them cost one element.
export default function DotCount({ total, solid = total, unit, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const cols = Math.min(COLS, total);
  const rows = Math.ceil(total / COLS);
  const fullRows = Math.floor(solid / COLS);
  const rest = solid % COLS;
  const box = (c: number, r: number, top = 0) => ({
    width: `calc(var(--step) * ${c})`,
    height: `calc(var(--step) * ${r})`,
    top: `calc(var(--step) * ${top})`,
  });

  return (
    <div ref={ref} role="img" aria-label={label}>
      <div className="dots-reveal relative" data-on={on} style={box(cols, rows)}>
        <div className="dots absolute left-0 text-[color:var(--line-strong)]" style={box(cols, rows)} />
        {fullRows > 0 && <div className="dots absolute left-0 bg-[color:var(--bg)] text-[color:var(--ink)]" style={box(COLS, fullRows)} />}
        {rest > 0 && <div className="dots absolute left-0 bg-[color:var(--bg)] text-[color:var(--ink)]" style={box(rest, 1, fullRows)} />}
      </div>
      <p className="mono mt-2 text-[11px] text-[color:var(--muted)]">1 dot = {unit}</p>
    </div>
  );
}
