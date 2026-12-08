import Header from "@/components/site/Header";
import Contact from "@/components/site/Contact";
import Ledger from "@/components/variants/Ledger";
import { FIGURES, ROLES } from "@/data/career";
import { WORK } from "@/data/work";

// Layout D. Two sentences about who this is, then the whole record as tables.
export default function LedgerPage() {
  // the page is built once, so this is the month it was last published
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <>
      <Header />
      <main>
        <section className="gutter pb-12 pt-28 md:pt-32">
          <h1 className="max-w-[30ch] text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em]">
            I&apos;m a data analyst and GenAI engineer in Cairo.{" "}
            <span className="text-[color:var(--muted)]">
              I answered support tickets before I analysed them. Now I measure what AI does with them, and build the tools around it.
            </span>
          </h1>
          <p className="mono mt-8 text-[12px] text-[color:var(--muted)]">
            The whole record: {WORK.length} projects / {FIGURES.length} measured results / {ROLES.length} roles
          </p>
        </section>
        <Ledger updated={updated} />
      </main>
      <Contact />
    </>
  );
}
