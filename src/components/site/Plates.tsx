"use client";

// The work as large plates: one picture, what it is, what I did, where it stands.

import { useEffect, useRef, useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import DotCanvas from "@/components/site/dots/DotCanvas";
import { MISSES, PILE } from "@/components/site/dots/data";
import Rise from "@/components/site/Rise";
import { Elsewhere, WorkLink } from "@/components/site/WorkList";
import type { Project } from "@/data/projects";
import { WORK } from "@/data/work";

const BUILT = WORK.filter((w) => !w.project);
const DESIGNED = WORK.filter((w) => w.project);
const two = (n: number) => String(n).padStart(2, "0");
const FRAME =
  "block aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[color:var(--line)] transition-[border-color] duration-150 group-hover:border-[color:var(--line-strong)]";

// The X-ray has no screenshot: its picture is the dots themselves.
// They sit as the unread pile until the plate is scrolled to, then sort into right and wrong.
function XrayPlate() {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState(PILE);

  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setView(MISSES), 450);
      },
      { threshold: 0.55 }
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className={`${FRAME} px-5 pb-2 pt-5`}>
      <DotCanvas view={view} interactive="none" label="2,000 support messages, with the 93 the AI tagged wrong marked" className="h-full" />
    </div>
  );
}

export default function Plates() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="gutter scroll-mt-8 pb-24 pt-24">
      <h2 className="text-[15px] text-[color:var(--muted)]">Work</h2>
      <div className="mt-4 border-t border-[color:var(--line)]">
        {BUILT.map((w, n) => (
          <article
            key={w.slug}
            className="grid items-start gap-x-12 gap-y-6 border-b border-[color:var(--line)] py-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:py-14"
          >
            <Rise>
              <WorkLink item={w} onOpen={setOpen} className="group block">
                {w.image ? (
                  <span className={FRAME}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={w.image}
                      alt={`${w.name}: ${w.what.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                      className={`zoom h-full w-full object-cover ${w.crop === "top" ? "object-top" : ""}`}
                    />
                  </span>
                ) : (
                  <XrayPlate />
                )}
              </WorkLink>
            </Rise>
            <Rise delay={90}>
              <p className="mono text-[12px] text-[color:var(--muted)]">
                {two(n + 1)} / {w.year} / {w.role}
              </p>
              <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.025em]">{w.name}</h3>
              <p className="mt-2 text-[17px] text-[color:var(--muted)]">{w.what}</p>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed">{w.did}</p>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[color:var(--muted)]">{w.proof}</p>
              <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                {w.links.map((l) => (
                  <a key={l.href} href={l.href} className="link" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l.label}
                  </a>
                ))}
              </p>
            </Rise>
          </article>
        ))}
      </div>

      <h2 className="mt-20 text-[15px] text-[color:var(--muted)]">Design</h2>
      <ul className="mt-4 grid gap-x-8 gap-y-10 border-t border-[color:var(--line)] pt-8 sm:grid-cols-3">
        {DESIGNED.map((w, n) => (
          <Rise as="li" key={w.slug} delay={n * 80}>
            <WorkLink item={w} onOpen={setOpen} className="group block w-full cursor-pointer text-left">
              <span className="block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[color:var(--line)] transition-[border-color] duration-150 group-hover:border-[color:var(--line-strong)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.image} alt="" loading="lazy" decoding="async" className="zoom h-full w-full object-cover" />
              </span>
              <span className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-[20px] font-medium tracking-[-0.01em]">{w.name}</span>
                <span className="mono text-[12px] text-[color:var(--muted)]">{w.year}</span>
              </span>
              <span className="mt-1 block text-[15px] text-[color:var(--muted)]">{w.what}</span>
              <span className="mono mt-2 block text-[12px] text-[color:var(--muted)]">{w.proof}</span>
            </WorkLink>
          </Rise>
        ))}
      </ul>
      <Elsewhere className="mt-10" />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
