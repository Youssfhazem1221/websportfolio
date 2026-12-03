import Link from "next/link";
import LoopVideo from "./LoopVideo";

export type BehanceModule = { kind: "img" | "video"; name: string; w: number; h: number };

type Link_ = { label: string; href: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  links: Link_[];
  /** boards: <img>/<name>.webp (1400w) and <name>@2x.webp (2400w); loop posters: <name>-poster.webp */
  img: string;
  /** loops: <media>/<name>.mp4 */
  media: string;
  modules: BehanceModule[];
  /** the colour the boards sit on, so the gaps between them disappear */
  bg: string;
  alt: (name: string) => string;
};

// The case study exactly as it runs on Behance: boards stacked flush, full width up to 1400px,
// with the loops inline where Behance has them.
export default function BehanceScroll({ eyebrow, title, lede, links, img, media, modules, bg, alt }: Props) {
  return (
    <>
      <section className="pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="container-x">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-[color:var(--ink-dim)] transition-colors hover:text-[color:var(--accent)]"
          >
            <span aria-hidden>←</span> All work
          </Link>
          <div className="mt-8 flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-[color:var(--accent)]" />
            <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--ink-dim)]">{eyebrow}</span>
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-6xl font-black uppercase leading-[0.9] tracking-tight md:text-8xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[color:var(--ink-dim)]">{lede}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  i === 0
                    ? "inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[color:var(--accent-press)]"
                    : "inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                }
              >
                {l.label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] overflow-hidden md:rounded-t-2xl" style={{ background: bg }}>
        {modules.map((m, i) =>
          m.kind === "video" ? (
            <LoopVideo
              key={m.name}
              src={`${media}/${m.name}.mp4`}
              poster={`${img}/${m.name}-poster.webp`}
              width={m.w}
              height={m.h}
              label={alt(m.name)}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={m.name}
              src={`${img}/${m.name}.webp`}
              srcSet={`${img}/${m.name}.webp 1400w, ${img}/${m.name}@2x.webp 2400w`}
              sizes="(min-width: 1400px) 1400px, 100vw"
              width={m.w}
              height={m.h}
              alt={alt(m.name)}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              decoding="async"
              className="block h-auto w-full"
            />
          ),
        )}
      </div>
    </>
  );
}
