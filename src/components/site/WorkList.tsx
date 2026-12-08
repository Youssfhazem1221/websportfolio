"use client";

import { useState } from "react";
import Link from "next/link";
import ProjectModal from "@/components/ProjectModal";
import type { Project } from "@/data/projects";
import { WORK, type Work } from "@/data/work";
import { SITE } from "@/lib/site";

const ROW =
  "group grid w-full cursor-pointer items-center gap-x-8 gap-y-2 border-b border-[color:var(--line)] py-5 text-left transition-colors duration-150 hover:bg-[color:var(--hover)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_10rem]";

function Cells({ item }: { item: Work }) {
  return (
    <>
      <span className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.02em]">{item.name}</span>
      <span className="text-[15px] leading-snug">
        <span className="block text-[color:var(--muted)] transition-colors duration-150 group-hover:text-[color:var(--ink)]">{item.what}</span>
        <span className="mono mt-1.5 block text-[12px] text-[color:var(--muted)]">
          {item.role}, {item.year}
        </span>
      </span>
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className={`aspect-[16/10] w-full max-w-[20rem] rounded-[4px] border border-[color:var(--line)] object-cover md:max-w-none ${
            item.crop === "top" ? "object-top" : ""
          }`}
        />
      ) : (
        <span className="hidden md:block" />
      )}
    </>
  );
}

/** One row of work that goes wherever that piece of work lives: a page here, a site elsewhere, or its screens in place. */
export function WorkLink({
  item,
  onOpen,
  className,
  children,
}: {
  item: Work;
  onOpen: (p: Project) => void;
  className?: string;
  children: React.ReactNode;
}) {
  if (item.project)
    return (
      <button className={className} onClick={() => onOpen(item.project!)} aria-haspopup="dialog">
        {children}
      </button>
    );
  if (item.href!.startsWith("/"))
    return (
      <Link className={className} href={item.href!}>
        {children}
      </Link>
    );
  return (
    <a className={className} href={item.href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Elsewhere({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[15px] text-[color:var(--muted)] ${className}`}>
      Also:{" "}
      <a className="link text-[color:var(--ink)]" href="https://youssf.waraqa.art" target="_blank" rel="noopener noreferrer">
        paper motion films
      </a>{" "}
      and{" "}
      <a className="link text-[color:var(--ink)]" href={SITE.behance} target="_blank" rel="noopener noreferrer">
        all design work on Behance
      </a>
    </p>
  );
}

export default function WorkList() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="gutter scroll-mt-8 pb-24 pt-24">
      <h2 className="text-[15px] text-[color:var(--muted)]">Work</h2>
      <ul className="mt-4 border-t border-[color:var(--line)]">
        {WORK.map((item) => (
          <li key={item.slug}>
            <WorkLink item={item} onOpen={setOpen} className={ROW}>
              <Cells item={item} />
            </WorkLink>
          </li>
        ))}
      </ul>
      <Elsewhere className="mt-6" />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
