"use client";

import { useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** running time on the play button, e.g. "0:43" */
  length: string;
  label: string;
};

// Click to play: nothing but the poster loads until then (preload="none"), then the native controls take over.
// /media/* goes through functions/media/[[path]].js so Safari gets the byte ranges it needs.
export default function DemoVideo({ src, poster, width, height, length, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
        className="block h-auto w-full"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play ${label} (${length})`}
          className="group absolute inset-0 grid place-items-center bg-[rgba(22,21,28,0.3)] transition-colors hover:bg-[rgba(22,21,28,0.18)]"
        >
          <span className="inline-flex items-center gap-3 rounded-full bg-[color:var(--accent)] px-6 py-3.5 text-base font-semibold text-white shadow-[0_18px_40px_-14px_rgba(27,69,224,0.75)] transition-transform group-hover:scale-[1.04]">
            <svg aria-hidden width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
              <path d="M0 0.8v14.4a.8.8 0 0 0 1.2.7l12.3-7.2a.8.8 0 0 0 0-1.4L1.2.1A.8.8 0 0 0 0 .8z" />
            </svg>
            Play the demo · {length}
          </span>
        </button>
      )}
    </div>
  );
}
