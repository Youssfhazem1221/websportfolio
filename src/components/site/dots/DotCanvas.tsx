"use client";

// The dot engine. One canvas, 2,000 dots, and a `view` that says how they are laid out.
// Every page that shows the messages uses this: it owns motion, pointing and picking,
// and reports what you point at or pick so the page can say it in words.
// Canvas only, no filters, and the frame loop stops as soon as the dots settle.

import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type Ref } from "react";
import { N, ROWS, SCATTER, VIEWS, layout, num, summarise, type Picked, type Row } from "./data";

const INK = "17,17,19";
const ACCENT = "217,58,31";
const DURATION = 760;
const WAVE = 260;
const ARRIVE = 900;
const FOCUS = 320;
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

export type DotCanvasHandle = { clear: () => void };

type Props = {
  view: number;
  /** "full": point at a dot and drag a box. "hover": point only. "none": a picture. */
  interactive?: "full" | "hover" | "none";
  /** dots outside this mask step back; null lets them all come forward again */
  focus?: Uint8Array | null;
  /** the first paint drops the dots in from above */
  arrive?: boolean;
  onHover?: (row: Row | null) => void;
  onPicked?: (picked: Picked | null) => void;
  /** sizes the whole block; it must end up with a height */
  className?: string;
  label: string;
  ref?: Ref<DotCanvasHandle>;
};

export default function DotCanvas({
  view,
  interactive = "full",
  focus,
  arrive = false,
  onHover,
  onPicked,
  className = "",
  label,
  ref,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ W: 0, H: 0 });
  const L = useMemo(() => (size.W && size.H ? layout(VIEWS[view], size.W, size.H) : null), [view, size]);

  // Animation state lives in a ref so pointer moves and frames never re-render React
  const S = useRef({
    cur: new Float32Array(N * 2),
    from: new Float32Array(N * 2),
    to: new Float32Array(N * 2),
    delay: new Float32Array(N),
    sel: new Uint8Array(N),
    selN: 0,
    mix: 0, // how far the unpicked dots have stepped back, 0 to 1
    mixFrom: 0,
    mixTo: 0,
    r: 2.4,
    rFrom: 2.4,
    rTo: 2.4,
    flag: 0, // how far the "AI was wrong" colouring is on, 0 to 1
    flagFrom: 0,
    flagTo: 0,
    start: 0,
    W: 0,
    H: 0,
    raf: 0,
    hover: -1,
    ready: false,
    view: -1,
    down: null as null | { x: number; y: number },
    brush: null as null | { x: number; y: number; w: number; h: number },
  });

  const draw = useCallback(() => {
    const s = S.current;
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, s.W, s.H);

    // Four kinds of dot: tagged right or wrong, each either in focus or stepped back.
    // The accent only ever means "the AI got this one wrong".
    const base = 0.82 - 0.6 * s.flag;
    const front = 0.92 - 0.42 * s.flag;
    const back = 0.16 - 0.06 * s.flag;
    const split = s.mix > 0;
    const fills = [
      `rgba(${INK},${base + (front - base) * s.mix})`,
      `rgba(${INK},${base + (back - base) * s.mix})`,
      `rgba(${ACCENT},${0.82 + 0.18 * s.flag})`,
      `rgba(${ACCENT},${1 - 0.72 * s.mix})`,
    ];
    for (let kind = 0; kind < 4; kind++) {
      ctx.fillStyle = fills[kind];
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const k = (s.flag > 0 && ROWS[i][3] === 0 ? 2 : 0) + (split && !s.sel[i] ? 1 : 0);
        if (k !== kind) continue;
        const x = s.cur[i * 2], y = s.cur[i * 2 + 1];
        ctx.moveTo(x + s.r, y);
        ctx.arc(x, y, s.r, 0, 6.2832);
      }
      ctx.fill();
    }

    if (s.brush) {
      const b = s.brush;
      ctx.fillStyle = `rgba(${ACCENT},0.06)`;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = `rgb(${ACCENT})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(b.x) + 0.5, Math.round(b.y) + 0.5, Math.round(b.w), Math.round(b.h));
    } else if (s.hover >= 0) {
      const x = s.cur[s.hover * 2], y = s.cur[s.hover * 2 + 1];
      ctx.strokeStyle = `rgb(${ACCENT})`;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(Math.round(x - s.r - 4) + 0.5, Math.round(y - s.r - 4) + 0.5, (s.r + 4) * 2, (s.r + 4) * 2);
    }
  }, []);

  // The frame loop keeps itself in a ref so it can schedule its own next frame
  const tick = useRef<(now: number) => void>(() => {});
  useEffect(() => {
    tick.current = (now: number) => {
      const s = S.current;
      const el = now - s.start;
      let moving = el < FOCUS;
      for (let i = 0; i < N; i++) {
        const t = Math.min(1, Math.max(0, (el - s.delay[i]) / DURATION));
        if (t < 1) moving = true;
        const e = ease(t);
        s.cur[i * 2] = s.from[i * 2] + (s.to[i * 2] - s.from[i * 2]) * e;
        s.cur[i * 2 + 1] = s.from[i * 2 + 1] + (s.to[i * 2 + 1] - s.from[i * 2 + 1]) * e;
      }
      const g = ease(Math.min(1, el / DURATION));
      s.r = s.rFrom + (s.rTo - s.rFrom) * g;
      s.flag = s.flagFrom + (s.flagTo - s.flagFrom) * g;
      s.mix = s.mixFrom + (s.mixTo - s.mixFrom) * ease(Math.min(1, el / FOCUS));
      draw();
      s.raf = moving ? requestAnimationFrame(tick.current) : 0;
    };
  }, [draw]);

  // Start (or re-aim) a move from wherever everything is right now.
  // Starting from the current frame is what lets a new sort interrupt the one still running.
  const run = useCallback(() => {
    const s = S.current;
    s.from.set(s.cur);
    s.rFrom = s.r;
    s.flagFrom = s.flag;
    s.mixFrom = s.mix;
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.cur.set(s.to);
      s.r = s.rTo;
      s.flag = s.flagTo;
      s.mix = s.mixTo;
      draw();
      return;
    }
    s.start = performance.now();
    s.raf = requestAnimationFrame(tick.current);
  }, [draw]);

  // A new layout: either the view changed (sweep the dots across) or the box was resized (follow it)
  useLayoutEffect(() => {
    if (!L) return;
    const s = S.current;
    const c = canvas.current!;
    const dpr = window.devicePixelRatio || 1;
    if (s.W !== size.W || s.H !== size.H) {
      s.W = size.W;
      s.H = size.H;
      c.width = size.W * dpr;
      c.height = size.H * dpr;
    }
    const first = !s.ready;
    const sorted = s.view !== view;
    const running = s.raf !== 0;
    s.ready = true;
    s.view = view;
    s.to = L.to;
    s.rTo = L.r;
    s.flagTo = VIEWS[view].flagWrong ? 1 : 0;

    if (first && arrive && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // First paint: the messages drop into the inbox one after another
      for (let i = 0; i < N; i++) {
        s.cur[i * 2] = L.to[i * 2];
        s.cur[i * 2 + 1] = -8 - SCATTER[i][2] * size.H * 0.25;
        s.delay[i] = (i / N) * ARRIVE;
      }
      s.r = L.r;
      run();
    } else if (!first && (sorted || running)) {
      for (let i = 0; i < N; i++) s.delay[i] = (L.to[i * 2] / size.W) * WAVE;
      run();
    } else {
      s.cur.set(L.to);
      s.r = L.r;
      s.flag = s.flagTo;
      s.mix = s.mixTo;
      draw();
    }
  }, [L, view, size, arrive, run, draw]);

  // The page can hand over a set of dots to keep in focus (the walk-through does)
  useLayoutEffect(() => {
    if (focus === undefined) return;
    const s = S.current;
    if (focus) {
      s.sel.set(focus);
      s.selN = focus.reduce((n, v) => n + v, 0);
    }
    s.mixTo = focus ? 1 : 0;
    if (s.ready) run();
  }, [focus, run]);

  // Follow the box
  useEffect(() => {
    const el = wrap.current!;
    const state = S.current;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(state.raf);
      state.raf = 0;
    };
  }, []);

  const clear = useCallback(() => {
    const s = S.current;
    if (!s.selN) return;
    s.sel.fill(0);
    s.selN = 0;
    s.mix = s.mixTo = 0;
    onPicked?.(null);
    if (!s.raf) draw();
  }, [draw, onPicked]);
  useImperativeHandle(ref, () => ({ clear }), [clear]);

  const at = (e: React.PointerEvent) => {
    const box = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  // Mouse: the nearest dot under the pointer. Touch: the dot you tap.
  const point = (e: React.PointerEvent) => {
    const s = S.current;
    const { x: mx, y: my } = at(e);
    const reach = e.pointerType === "mouse" ? Math.max(9, s.r + 5) : 22;
    let best = -1, bd = reach * reach;
    for (let i = 0; i < N; i++) {
      const dx = s.cur[i * 2] - mx, dy = s.cur[i * 2 + 1] - my;
      const d = dx * dx + dy * dy;
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    if (best !== s.hover) {
      s.hover = best;
      onHover?.(best < 0 ? null : ROWS[best]);
      if (!s.raf) draw();
    }
  };

  const onDown = (e: React.PointerEvent) => {
    // A finger drag has to keep scrolling the page, so only a mouse or pen draws the box
    if (e.pointerType === "touch" || interactive !== "full") return point(e);
    if (e.button !== 0) return;
    S.current.down = at(e);
    canvas.current!.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const s = S.current;
    if (!s.down) return point(e);
    const p = at(e);
    if (!s.brush && Math.hypot(p.x - s.down.x, p.y - s.down.y) < 4) return;
    const b = {
      x: Math.min(p.x, s.down.x),
      y: Math.min(p.y, s.down.y),
      w: Math.abs(p.x - s.down.x),
      h: Math.abs(p.y - s.down.y),
    };
    s.brush = b;
    s.hover = -1;
    s.selN = 0;
    for (let i = 0; i < N; i++) {
      const x = s.cur[i * 2], y = s.cur[i * 2 + 1];
      const inside = x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h ? 1 : 0;
      s.sel[i] = inside;
      s.selN += inside;
    }
    // while you drag, the split is instant: the box has to feel attached to the hand
    s.mix = s.mixTo = s.selN ? 1 : 0;
    onHover?.(null);
    onPicked?.(summarise(s.sel));
    if (!s.raf) draw();
  };

  const onUp = (e: React.PointerEvent) => {
    const s = S.current;
    if (!s.down) return;
    canvas.current!.releasePointerCapture(e.pointerId);
    const dragged = s.brush !== null;
    s.down = null;
    s.brush = null;
    // A plain click on the canvas lets go of the group
    if (!dragged) clear();
    if (!s.raf) draw();
  };

  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return; // a tapped dot stays read out
    S.current.hover = -1;
    onHover?.(null);
    if (!S.current.raf) draw();
  };

  const labels = L?.labels ?? [];
  const bands = labels.length > 0 && labels[0].y !== null;
  const live = interactive !== "none";

  return (
    <div className={`flex flex-col ${className}`}>
      <div ref={wrap} className="relative min-h-0 flex-1">
        <canvas
          ref={canvas}
          {...(live
            ? { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp, onPointerLeave: onLeave }
            : {})}
          className={`absolute inset-0 h-full w-full touch-pan-y select-none ${
            interactive === "full" ? "cursor-crosshair" : live ? "" : "pointer-events-none"
          }`}
          aria-label={label}
          role="img"
        />
        {bands &&
          labels.map((l) => (
            <div key={`${view}${l.label}`} className="fade pointer-events-none absolute left-0 flex items-baseline gap-2 text-[12px] leading-[15px]" style={{ top: l.y! }}>
              <span className="mono">{num(l.count)}</span>
              <span className="text-[color:var(--muted)]">{l.label}</span>
            </div>
          ))}
      </div>

      <div className={`relative mt-2 shrink-0 text-[12px] ${bands ? "h-0" : "h-10"}`}>
        {!bands &&
          labels.map((l, i) => (
            <div
              key={`${view}${l.label}`}
              className="fade absolute top-0 border-t border-[color:var(--line)] pt-1.5"
              // eleven columns in a narrow box: the names drop a size before they are cut short
              style={{ left: l.x, width: l.w, animationDelay: `${120 + i * 24}ms`, fontSize: l.w < 72 ? 11 : undefined }}
            >
              <div className="mono">{num(l.count)}</div>
              <div className="truncate text-[color:var(--muted)]">{l.label}</div>
            </div>
          ))}
      </div>
    </div>
  );
}
