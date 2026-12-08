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
      <section className="gutter pb-12 pt-28 md:pt-36">
        <Link href="/#work" className="link text-[15px]">
          All work
        </Link>
        <p className="mt-10 text-[15px] text-[color:var(--muted)]">{eyebrow}</p>
        <h1 className="mt-3 text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-none tracking-[-0.04em]">{title}</h1>
        <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-[color:var(--muted)]">{lede}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] mb-24 overflow-hidden" style={{ background: bg }}>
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
