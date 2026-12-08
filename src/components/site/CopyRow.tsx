"use client";

import { useRef, useState } from "react";

function useCopy(value: string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // no clipboard here (old browser, blocked permission): open the mail app instead
      window.location.href = `mailto:${value}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  return { copied, copy };
}

// The same thing inside a sentence: the address is the button, and the word after it says what happened.
export function CopyInline({ value }: { value: string }) {
  const { copied, copy } = useCopy(value);
  return (
    <button onClick={copy} className="group cursor-pointer text-left">
      <span className="link">{value}</span>{" "}
      <span key={String(copied)} aria-live="polite" className="fade mono text-[12px] text-[color:var(--muted)]">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

// Clicking the email copies it. The row itself says so, right where you clicked.
export default function CopyRow({ label, value }: { label: string; value: string }) {
  const { copied, copy } = useCopy(value);

  return (
    <button
      onClick={copy}
      className="grid w-full cursor-pointer grid-cols-[5rem_minmax(0,1fr)_auto] gap-x-8 border-b border-[color:var(--line)] py-3 text-left transition-colors duration-150 hover:bg-[color:var(--hover)]"
    >
      <span>{label}</span>
      <span className="mono truncate text-[13px] leading-[1.75] text-[color:var(--muted)]">{value}</span>
      <span key={String(copied)} aria-live="polite" className="fade mono text-[12px] leading-[1.9] text-[color:var(--muted)]">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
