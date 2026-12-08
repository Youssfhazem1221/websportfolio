import type { ReactNode } from "react";
import { CATS, URGENCY, num, type Picked, type Row } from "./data";

export const XRAY = "https://support-inbox-xray.pages.dev";

// The dataset's licence (CDLA-Sharing 1.0) lets the messages be published as long as the
// source is credited, the licence is linked and changes are stated. This line does all three.
export function Credit() {
  return (
    <>
      <a
        className="link"
        href="https://huggingface.co/datasets/bitext/Bitext-customer-support-llm-chatbot-training-dataset"
        target="_blank"
        rel="noopener noreferrer"
      >
        Bitext&apos;s public support dataset
      </a>{" "}
      (
      <a className="link" href="https://cdla.dev/sharing-1-0/" target="_blank" rel="noopener noreferrer">
        CDLA-Sharing 1.0
      </a>
      , shortened)
    </>
  );
}

type Props = {
  row: Row | null;
  picked?: Picked | null;
  onClear?: () => void;
  /** what the line says when nothing is pointed at or picked */
  idle: ReactNode;
  /** the row came from the reader, not from the visitor: it fades in and is not read out loud */
  auto?: boolean;
  className?: string;
};

// One line under the dots that puts into words whatever you are pointing at or have picked.
export default function Readout({ row, picked, onClear, idle, auto = false, className = "" }: Props) {
  return (
    <div aria-live={auto ? "off" : "polite"} className={`text-[13px] leading-snug ${className}`}>
      {row ? (
        <p key={auto ? row[0] : "pointed"} className={auto ? "fade" : undefined}>
          <span>“{row[0]}”</span>{" "}
          <span className="mono text-[12px] text-[color:var(--muted)] sm:ml-2">
            {CATS[row[1]].toLowerCase()} / {row[2]} / {URGENCY[row[4]].toLowerCase()} urgency
            {row[3] === 0 && <span className="text-[color:var(--accent-ink)]"> / AI tagged it {row[6]}</span>}
          </span>
        </p>
      ) : picked ? (
        <p>
          <span className="mono">{num(picked.n)}</span> picked.{" "}
          <span className="text-[color:var(--muted)]">
            <span className="mono text-[color:var(--ink)]">{num(picked.bot)}</span> a bot can answer,{" "}
            <span className="mono text-[color:var(--ink)]">{num(picked.high)}</span> are urgent,{" "}
            <span className="mono text-[color:var(--accent-ink)]">{num(picked.wrong)}</span> the AI tagged wrong. Most are about{" "}
            {picked.topic.toLowerCase()} (<span className="mono">{num(picked.topicN)}</span>). Now sort them and watch where they go.
          </span>{" "}
          <button onClick={onClear} className="link press cursor-pointer">
            Let go
          </button>
        </p>
      ) : (
        <p className="text-[color:var(--muted)]">{idle}</p>
      )}
    </div>
  );
}
