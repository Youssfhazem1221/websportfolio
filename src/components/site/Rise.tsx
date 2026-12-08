"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type Ref } from "react";

type Props = {
  as?: "div" | "li" | "article" | "p";
  /** milliseconds after its neighbours, for things that come in as a row */
  delay?: number;
  className?: string;
  children: ReactNode;
};

// One watcher for every block on the page
let io: IntersectionObserver | null = null;
function watch(el: HTMLElement) {
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.rise = "in";
        io!.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  io.observe(el);
  return () => io!.unobserve(el);
}

// A block that waits just below its place and rises in the first time it is scrolled to.
// Whatever is already on screen (or above it) when the page loads is left alone,
// and the waiting state is set here, in script, so the page reads the same without it.
export default function Rise({ as = "div", delay = 0, className = "", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.rise = "wait";
    return watch(el);
  }, []);
  const Tag = as as "div";
  return (
    <Tag ref={ref as Ref<HTMLDivElement>} className={`rise ${className}`} style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
