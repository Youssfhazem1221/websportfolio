"use client";

import { useEffect, useRef } from "react";

const TIME = 900;

// A figure that counts up to its value the first time it is scrolled to.
// The page is built with the real value in place, and the count is written straight to
// the element, so nothing re-renders while it runs.
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    // "$2,700", "30,000", "95.3%": what comes before the number, the number, what comes after
    const m = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, before, body, after] = m;
    const target = Number(body.replace(/,/g, ""));
    const decimals = (body.split(".")[1] ?? "").length;
    const show = (n: number) =>
      (el.textContent = before + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after);

    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / TIME);
          show(target * (1 - Math.pow(1 - t, 4)));
          if (t < 1) raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
