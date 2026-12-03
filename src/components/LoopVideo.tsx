"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

// A silent loop that plays like a GIF, but only while it's on screen: nothing past the poster loads
// until it scrolls near (preload="none"), and it pauses again once it leaves.
// Reduced motion keeps the poster.
export default function LoopVideo({ src, poster, width, height, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      preload="none"
      muted
      loop
      playsInline
      aria-label={label}
      className="block h-auto w-full"
    />
  );
}
