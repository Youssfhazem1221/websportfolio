import Header from "./Header";
import Walk from "./Walk";
import SortedHero from "./SortedHero";
import Plates from "./Plates";
import { Experience, Figures, Tools } from "./About";
import Repos from "./Repos";
import Rise from "./Rise";
import Contact from "./Contact";
import type { Repo } from "@/lib/github";

const LABEL = "text-[15px] text-[color:var(--muted)]";

// The home page. One job told step by step, then the same dots handed over,
// then the rest of the work, the numbers behind it, the code, and how to reach me.
export default function HomePage({ repos, home = false }: { repos: Repo[] | null; home?: boolean }) {
  return (
    <>
      <Header home={home} />
      <main>
        <Walk />

        <SortedHero
          heading="h2"
          arrive={false}
          autoplay
          intro="Your turn. The same 2,000 messages without the guide: change the sort, point at one, or drag a box around a few and watch where they go"
          className="min-h-[100svh] pb-6 pt-24"
        />

        <Plates />

        <section id="about" className="gutter scroll-mt-8 pb-24">
          <h2 className={LABEL}>Measured</h2>
          <div className="mt-4">
            <Figures />
          </div>
          <div className="mt-20 grid gap-x-8 gap-y-16 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
            <Rise>
              <h2 className={LABEL}>Experience</h2>
              <div className="mt-4">
                <Experience />
              </div>
            </Rise>
            <Rise delay={90}>
              <h2 className={LABEL}>Works with</h2>
              <div className="mt-4">
                <Tools />
              </div>
            </Rise>
          </div>
        </section>

        <Rise>
          <Repos initial={repos} />
        </Rise>
      </main>
      <Contact />
    </>
  );
}
