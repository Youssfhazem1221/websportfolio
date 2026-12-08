"use client";

// Layout B. One narrow column that reads like a note from me.
// The dots sit inside the text, and the words that name each sort are the controls.

import { useRef, useState, type ReactNode } from "react";
import Logo from "@/components/Logo";
import ProjectModal from "@/components/ProjectModal";
import { CopyInline } from "@/components/site/CopyRow";
import DotCanvas from "@/components/site/dots/DotCanvas";
import Readout, { Credit, XRAY } from "@/components/site/dots/Readout";
import { FACTS, FINDINGS, MISSES, PILE, RUN, TOPIC, URGENT, VIEWS, WHO, type Row } from "@/components/site/dots/data";
import { WorkLink } from "@/components/site/WorkList";
import { EDUCATION, ROLES } from "@/data/career";
import type { Project } from "@/data/projects";
import { WORK, type Work } from "@/data/work";
import { SITE } from "@/lib/site";

const BUILT = WORK.filter((w) => !w.project);
const DESIGNED = WORK.filter((w) => w.project);
const PAST = ROLES.filter((r) => r.did);

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="font-[family-name:var(--sans)] text-[14px] text-[color:var(--muted)]">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function Letter() {
  const [v, setV] = useState(PILE);
  const [row, setRow] = useState<Row | null>(null);
  const [open, setOpen] = useState<Project | null>(null);

  // A picture of the piece of work follows the pointer down the list.
  // It is moved straight on the element, so pointing never re-renders the page.
  const peek = useRef<HTMLDivElement>(null);
  const lists = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState<string | null>(null);
  const follow = (e: React.PointerEvent) => {
    const el = peek.current;
    if (!el || e.pointerType !== "mouse") return;
    const w = 288, h = 180;
    // with room beside the column the picture rides in the margin; without it, it trails the pointer
    const edge = lists.current!.getBoundingClientRect().right;
    const x = window.innerWidth - edge >= w + 48 ? edge + 32 : e.clientX + 20 + w > window.innerWidth ? e.clientX - 20 - w : e.clientX + 20;
    const y = Math.min(window.innerHeight - h - 12, Math.max(12, e.clientY - h / 2));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // The words that name a sort are the buttons for it
  const sort = (i: number, text: string) => (
    <button
      onClick={() => setV(i)}
      aria-pressed={v === i}
      className={`cursor-pointer underline decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-150 ${
        v === i
          ? "decoration-[color:var(--ink)] decoration-2"
          : "decoration-[color:var(--line-strong)] decoration-dotted hover:decoration-[color:var(--ink)] hover:decoration-solid"
      }`}
    >
      {text}
    </button>
  );

  const line = (item: Work) => (
    <li key={item.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setShown(item.image ?? null)}>
      <WorkLink
        item={item}
        onOpen={setOpen}
        className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-2 text-left"
      >
        <span>
          <span className="underline decoration-[color:var(--line-strong)] decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-150 group-hover:decoration-[color:var(--ink)]">
            {item.name}
          </span>
          <span className="text-[color:var(--muted)]">, {item.what[0].toLowerCase() + item.what.slice(1)}</span>
        </span>
        <span className="mono text-[12px] text-[color:var(--muted)]">{item.year}</span>
      </WorkLink>
    </li>
  );

  return (
    <div className="gutter font-[family-name:var(--serif)] text-[17px] leading-[1.65] sm:text-[18px]">
      <div className="mx-auto max-w-[40rem] pb-10 pt-10 sm:pt-16">
        <header className="font-[family-name:var(--sans)] text-[15px] leading-snug">
          <p className="flex items-center gap-2.5">
            <Logo className="h-6 w-6 shrink-0" />
            <span>{SITE.name}</span>
            <span lang="ar" dir="rtl" className="font-[family-name:var(--arabic)] text-[color:var(--muted)]">
              يوسف حازم
            </span>
          </p>
          <p className="mt-1 text-[color:var(--muted)]">{SITE.role}, Cairo</p>
        </header>

        <main>
          <h1 className="mt-14 text-[clamp(1.5rem,3.4vw,1.875rem)] font-normal leading-[1.3] tracking-[-0.01em] sm:mt-20">
            I answered customer support tickets before I analysed them.{" "}
            <span className="text-[color:var(--muted)]">Now I measure what AI does with them, and design and build the tools around it.</span>
          </h1>

          <p className="mt-10">
            The clearest way to show that is to do some of it here. Below are {FACTS.total.toLocaleString("en-US")} messages from a public support
            dataset. I had {RUN.model} tag every one, then scored each tag against the dataset&apos;s own label. Read them{" "}
            {sort(PILE, "as they arrive")}, {sort(TOPIC, "by topic")}, {sort(URGENT, "by urgency")}, {sort(WHO, "by who should answer")}, or see{" "}
            {sort(MISSES, `the ${FACTS.wrong} the AI got wrong`)}.
          </p>

          <figure className="my-10 font-[family-name:var(--sans)] lg:-mx-32 xl:-mx-40">
            <DotCanvas
              view={v}
              interactive="hover"
              arrive
              onHover={setRow}
              label={`2,000 support messages, ${VIEWS[v].tail}`}
              className="h-[440px] sm:h-[400px]"
            />
            <figcaption className="mt-3 border-t border-[color:var(--line)] pt-3">
              <Readout
                row={row}
                className="min-h-[2.6em]"
                idle={
                  <>
                    <span key={v} className="fade text-[color:var(--ink)]">
                      {FINDINGS[v]}.
                    </span>{" "}
                    <span className="sm:hidden">Tap a dot to read it</span>
                    <span className="hidden sm:inline">Point at a dot to read it</span>
                  </>
                }
              />
              <p className="mt-2 text-[12px] leading-snug text-[color:var(--muted)]">
                One dot is one message from <Credit />
              </p>
            </figcaption>
          </figure>

          <p>
            The full write-up is{" "}
            <a className="link" href={XRAY} target="_blank" rel="noopener noreferrer">
              Support Inbox X-ray
            </a>
            : the method, a second model for comparison, and what it cost, which was {RUN.costPer1000} per 1,000 messages in {RUN.when}. The{" "}
            <a className="link" href="https://github.com/Youssfhazem1221/support-inbox-xray" target="_blank" rel="noopener noreferrer">
              code
            </a>{" "}
            is public.
          </p>

          <Section title="Now">
            <p>
              I work at Revibe as a data analyst, and since August 2026 as a GenAI engineer: dashboards and KPI reporting first, now retrieval
              pipelines, prompts and guardrails. On the side I run{" "}
              <a className="link" href="https://waraqa.art" target="_blank" rel="noopener noreferrer">
                Waraqa
              </a>
              , a sketchbook brand, on a store and a CRM I built myself.
            </p>
          </Section>

          <div ref={lists} onPointerEnter={() => setArmed(true)} onPointerMove={follow} onPointerLeave={() => setShown(null)}>
            <Section title="Work">
              <ul>{BUILT.map(line)}</ul>
            </Section>
            <Section title="Design">
              <ul>{DESIGNED.map(line)}</ul>
            </Section>
          </div>

          <Section title="In the past, I">
            <ul>
              {PAST.map((r) => (
                <li key={r.when} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-2">
                  <span>{r.did}</span>
                  <span className="mono text-[12px] text-[color:var(--muted)]">{r.years}</span>
                </li>
              ))}
              <li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-2">
                <span>studied Management Information Systems at Thebes Academy</span>
                <span className="mono text-[12px] text-[color:var(--muted)]">{EDUCATION.slice(-4)}</span>
              </li>
            </ul>
          </Section>

          <Section title="Elsewhere">
            <p>
              <a className="link" href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              ,{" "}
              <a className="link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              ,{" "}
              <a className="link" href={SITE.behance} target="_blank" rel="noopener noreferrer">
                Behance
              </a>
              , my{" "}
              <a className="link" href="https://youssf.waraqa.art" target="_blank" rel="noopener noreferrer">
                paper motion films
              </a>
              , and my{" "}
              <a className="link" href={SITE.cv}>
                CV
              </a>{" "}
              as a PDF.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              <a className="link" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              is the fastest way to reach me. Email works too: <CopyInline value={SITE.email} /> I usually reply within a day.
            </p>
          </Section>
        </main>

        <footer className="mono mt-20 text-[12px] text-[color:var(--muted)]">
          {SITE.location}, {new Date().getFullYear()}
        </footer>
      </div>

      {/* the picture that follows the pointer; mouse only, and loaded the first time the list is touched */}
      <div
        ref={peek}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-30 hidden h-[180px] w-[288px] overflow-hidden rounded-[4px] border border-[color:var(--line)] bg-[color:var(--bg)] transition-opacity duration-150 md:block ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      >
        {armed &&
          WORK.filter((w) => w.image).map((w) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={w.slug}
              src={w.image}
              alt=""
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${w.crop === "top" ? "object-top" : ""} ${
                shown === w.image ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
