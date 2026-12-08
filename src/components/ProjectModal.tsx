"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project | null;
  onClose: () => void;
};

// A design case study's screens, opened over the page. Escape or the backdrop closes it.
export default function ProjectModal({ project, onClose }: Props) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const before = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(17,17,19,0.6)]"
      onClick={onClose}
    >
      <div className="mx-auto min-h-full w-full max-w-[60rem] bg-[color:var(--bg)]" onClick={(e) => e.stopPropagation()}>
        <div className="gutter sticky top-0 z-10 flex items-baseline justify-between gap-6 border-b border-[color:var(--line)] bg-[color:var(--bg)] py-4 text-[15px]">
          <p className="min-w-0 truncate">
            {project.title}{" "}
            <span className="text-[color:var(--muted)]">
              {project.category.replace(" · ", ", ")}, {project.year}
            </span>
          </p>
          <button ref={close} onClick={onClose} className="link shrink-0 cursor-pointer">
            Close
          </button>
        </div>

        <div className="gutter py-8">
          <p className="max-w-[62ch] text-[17px] leading-relaxed">{project.overview.replace(/ — /g, ", ")}</p>
          <p className="mono mt-4 text-[12px] text-[color:var(--muted)]">{project.role.join(", ")}</p>
        </div>

        {project.images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`${project.title}, screen ${i + 1} of ${project.images.length}`}
            loading={i < 2 ? "eager" : "lazy"}
            className="block w-full"
          />
        ))}

        <div className="gutter flex items-baseline justify-between gap-6 py-6 text-[15px]">
          <span className="mono text-[12px] text-[color:var(--muted)]">{project.images.length} screens</span>
          <a href={project.behance} target="_blank" rel="noopener noreferrer" className="link">
            View on Behance
          </a>
        </div>
      </div>
    </div>
  );
}
