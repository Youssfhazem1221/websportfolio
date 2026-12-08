import Link from "next/link";
import Header from "@/components/site/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="gutter flex min-h-[100svh] flex-col justify-center">
        <h1 className="max-w-[20ch] text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]">
          This page is not here, <span className="text-[color:var(--muted)]">like a bus line nobody has mapped yet</span>
        </h1>
        <p className="mt-8 text-[15px]">
          <Link href="/" className="link">
            Back to the start
          </Link>
        </p>
      </main>
    </>
  );
}
