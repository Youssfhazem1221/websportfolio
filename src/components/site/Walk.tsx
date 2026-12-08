"use client";

// The walk-through that opens the home page. The dots stay on screen while you scroll, and every
// step of text re-sorts them and says what that sort shows. One sentence or two per step.

import { useEffect, useRef, useState, type ReactNode } from "react";
import DotCanvas from "@/components/site/dots/DotCanvas";
import Readout, { Credit, XRAY } from "@/components/site/dots/Readout";
import Words from "@/components/site/Words";
import { FACTS, MASKS, MISSES, PILE, RUN, TOPIC, URGENT, VIEWS, WHO, num, type Row } from "@/components/site/dots/data";

// a figure inside a sentence: it stays ink while the words around it step back
const N = ({ children }: { children: ReactNode }) => <span className="text-[color:var(--ink)]">{children}</span>;

type Step = { view: number; focus: Uint8Array | null; title: string; body: ReactNode };

const [twinA, twinB] = FACTS.twinPairs;

const STEPS: Step[] = [
  {
    view: PILE,
    focus: null,
    title: "This is a support inbox",
    body: (
      <>
        <N>{num(FACTS.total)}</N> messages from a public dataset. One dot is one message, in the order they arrived. Nobody has read them yet.
      </>
    ),
  },
  {
    view: TOPIC,
    focus: MASKS.top2,
    title: "What are people writing about?",
    body: (
      <>
        I had {RUN.model} read every message and tag it. Sorted into <N>{FACTS.topics} topics</N>, two of them, {FACTS.top2Names[0]}s and{" "}
        {FACTS.top2Names[1]}s, are <N>{FACTS.top2Share}%</N> of the inbox.
      </>
    ),
  },
  {
    view: URGENT,
    focus: MASKS.urgent,
    title: "What can’t wait?",
    body: (
      <>
        <N>{FACTS.urgent}</N> messages are urgent. <N>{FACTS.urgentTopicN}</N> of those are about an {FACTS.urgentTopic}.
      </>
    ),
  },
  {
    view: WHO,
    focus: MASKS.bot,
    title: "Who should answer?",
    body: (
      <>
        A bot could answer <N>{num(FACTS.bot)}</N>, which is <N>{FACTS.botShare}%</N>. Only <N>{FACTS.person}</N> need a person from the first
        reply, and <N>{FACTS.personTop2}</N> of those sit in two topics, {FACTS.personTop2Names[0]} and {FACTS.personTop2Names[1]}.
      </>
    ),
  },
  {
    view: WHO,
    focus: null,
    title: "How far can you trust that?",
    body: (
      <>
        Urgency and who answers have no answer key. They are the model&apos;s opinion. A second model agreed with it{" "}
        <N>{RUN.agreeUrgency}%</N> and <N>{RUN.agreeBot}%</N> of the time, so a person should check that part.
      </>
    ),
  },
  {
    view: MISSES,
    focus: null,
    title: "What each message asks for does have an answer key",
    body: (
      <>
        The dataset records the real request behind every message, one of {FACTS.intents}. I scored all {num(FACTS.total)} tags against it.{" "}
        <N>{FACTS.wrong}</N> are wrong, so <N>{FACTS.accuracy}%</N> are right.
      </>
    ),
  },
  {
    view: MISSES,
    focus: MASKS.twins,
    title: "Where it goes wrong",
    body: (
      <>
        <N>{FACTS.twinMistakes}</N> of the {FACTS.wrong} are two pairs of labels that mean nearly the same thing: {twinA[0]} read as {twinA[1]}, and{" "}
        {twinB[0]} read as {twinB[1]}. {FACTS.twinTopics[0][0].toUpperCase() + FACTS.twinTopics[0].slice(1)} and {FACTS.twinTopics[1]} messages are
        tagged wrong <N>{FACTS.twinTopicError}%</N> of the time. Everything else, <N>{FACTS.restError}%</N>.
      </>
    ),
  },
  {
    view: PILE,
    focus: null,
    title: "What it cost",
    body: (
      <>
        <N>{RUN.costPer1000}</N> and <N>{RUN.secondsPer1000} seconds</N> for every 1,000 messages, in {RUN.when}. The{" "}
        <a className="link text-[color:var(--ink)]" href={XRAY} target="_blank" rel="noopener noreferrer">
          report
        </a>{" "}
        has the method and a second model for comparison, and the{" "}
        <a
          className="link text-[color:var(--ink)]"
          href="https://github.com/Youssfhazem1221/support-inbox-xray"
          target="_blank"
          rel="noopener noreferrer"
        >
          code
        </a>{" "}
        is public.
      </>
    ),
  },
];

const two = (n: number) => String(n).padStart(2, "0");

// The page opens on this component: who is talking on the left, the inbox arriving on the right.
// Then the same dots stay put while the steps scroll past them.
export default function Walk() {
  // 0 is the opening; 1 to 8 are the steps
  const [i, setI] = useState(0);
  const [row, setRow] = useState<Row | null>(null);
  // the message the reader is on, shown whenever the visitor is not pointing at one
  const [read, setRead] = useState<Row | null>(null);
  const opening = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const step = STEPS[Math.max(0, i - 1)];

  // The block that crosses one line of the viewport is the current one.
  // Wide screens put that line in the middle; on a phone the dots hold the top, so it sits low.
  useEffect(() => {
    const stops: Element[] = [opening.current!, ...Array.from(list.current!.children)];
    const wide = window.matchMedia("(min-width: 768px)");
    let io: IntersectionObserver | undefined;
    const watch = () => {
      io?.disconnect();
      const at = wide.matches ? 50 : 86;
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setI(stops.indexOf(e.target));
        },
        { rootMargin: `-${at}% 0px -${100 - at}% 0px` }
      );
      stops.forEach((s) => io!.observe(s));
    };
    watch();
    wide.addEventListener("change", watch);
    return () => {
      io?.disconnect();
      wide.removeEventListener("change", watch);
    };
  }, []);

  // The rail jumps straight to a step: centred on a wide screen, just under the dots on a phone
  const go = (n: number) => {
    const el = list.current!.children[n] as HTMLElement;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const offset = wide ? Math.max(0, (window.innerHeight - el.offsetHeight) / 2) : panel.current!.offsetHeight;
    window.scrollTo({ top: top - offset + 1 });
  };

  return (
    <section
      aria-label="One inbox, start to finish"
      className="gutter md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-x-12 lg:gap-x-20"
    >
      <div
        ref={opening}
        className="flex min-h-[80svh] flex-col justify-end pb-12 pt-28 md:col-start-1 md:row-start-1 md:min-h-[100svh] md:justify-center md:pb-16 md:pt-24"
      >
        <h1 className="max-w-[20ch] text-[clamp(2.25rem,3.7vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          <Words text="I answered support tickets before I analysed them." from={80} />
          <span className="text-[color:var(--muted)]">
            <Words text="Now I measure what AI does with them, and build the tools around it." from={360} />
          </span>
        </h1>
        <p className="enter mt-7 max-w-[46ch] text-[17px] leading-relaxed text-[color:var(--muted)]" style={{ animationDelay: "620ms" }}>
          {`I'm Youssf Hazem, a data analyst and GenAI engineer in Cairo. Here is one small job from start to finish: ${num(FACTS.total)} support messages, sorted by an AI, and then the AI's work checked.`}
        </p>
        <p className="enter mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={{ animationDelay: "740ms" }}>
          <button onClick={() => go(0)} className="link press cursor-pointer">
            Start scrolling
          </button>
          <a href="#work" className="link text-[color:var(--muted)]">
            Skip to the work
          </a>
        </p>
      </div>

      {/* The dots. They hold still while the text moves past. */}
      <div
        ref={panel}
        className="sticky top-0 z-[1] -mx-6 flex h-[58svh] flex-col bg-[color:var(--bg)] px-6 pb-2 pt-3 md:col-start-2 md:row-span-2 md:row-start-1 md:mx-0 md:h-[100svh] md:self-start md:px-0 md:pb-8 md:pt-24"
      >
        <div className="mono flex items-center justify-between gap-4 text-[12px] text-[color:var(--muted)]">
          <div className="flex items-center gap-4">
            <span className="w-[4.5em] whitespace-nowrap">
              {i === 0 ? (
                "Scroll ↓"
              ) : (
                <>
                  <span className="text-[color:var(--ink)]">{two(i)}</span> / {two(STEPS.length)}
                </>
              )}
            </span>
            {/* one tick per step: it fills as you go, and each one takes you there */}
            <span role="group" aria-label="Steps" className="flex">
              {STEPS.map((s, n) => (
                <button
                  key={s.title}
                  onClick={() => go(n)}
                  aria-label={`Step ${n + 1}: ${s.title}`}
                  aria-current={i === n + 1 ? "step" : undefined}
                  className="group flex h-7 w-[18px] cursor-pointer items-center pr-[3px] sm:w-6"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-200 ${
                      n + 1 <= i ? "bg-[color:var(--ink)]" : "bg-[color:var(--line-strong)] group-hover:bg-[color:var(--muted)]"
                    }`}
                  />
                </button>
              ))}
            </span>
          </div>
          <span key={step.view} className="fade hidden whitespace-nowrap sm:block">
            {VIEWS[step.view].key}
          </span>
        </div>
        <DotCanvas
          view={step.view}
          focus={i === 0 ? null : step.focus}
          interactive="hover"
          arrive
          scan
          onScan={setRead}
          onHover={setRow}
          label={`2,000 support messages, ${VIEWS[step.view].tail}`}
          className="mt-2 min-h-0 flex-1"
        />
        <Readout
          row={row ?? read}
          auto={!row}
          className="mt-2 min-h-[3.4em] border-t border-[color:var(--line)] pt-2 text-[12px] md:min-h-[2.8em] md:text-[13px]"
          idle="One dot is one message"
        />
        <p className="mt-1 text-[11px] leading-snug text-[color:var(--muted)] md:text-[12px]">
          From <Credit />. <span className="md:hidden">Tap a dot to read it</span>
          <span className="hidden md:inline">Point at a dot to read it</span>
        </p>
      </div>

      <ol ref={list} className="md:col-start-1 md:row-start-2">
        {STEPS.map((s, n) => (
          <li
            key={s.title}
            aria-current={n + 1 === i ? "step" : undefined}
            className={`flex min-h-[62svh] flex-col justify-start pb-10 pt-8 transition-opacity duration-300 md:min-h-[84svh] md:justify-center md:py-10 ${
              n + 1 === i ? "opacity-100" : "opacity-30"
            }`}
          >
            <p className="mono text-[12px] text-[color:var(--muted)]">{two(n + 1)}</p>
            <h2 className="mt-3 max-w-[18ch] text-[clamp(1.625rem,2.8vw,2.375rem)] font-medium leading-[1.1] tracking-[-0.025em]">{s.title}</h2>
            <p className="mt-4 max-w-[38ch] text-[17px] leading-relaxed text-[color:var(--muted)]">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
