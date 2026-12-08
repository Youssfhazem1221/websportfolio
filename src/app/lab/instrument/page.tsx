import Header from "@/components/site/Header";
import SortedHero from "@/components/site/SortedHero";
import WorkList from "@/components/site/WorkList";
import About from "@/components/site/About";
import Repos from "@/components/site/Repos";
import Contact from "@/components/site/Contact";
import { SITE } from "@/lib/site";

// Layout A is the current home page, shown here beside the others so they can be compared.
export default function Instrument() {
  return (
    <>
      <Header />
      <main>
        <SortedHero intro={<>I&apos;m Youssf, a data analyst and GenAI engineer in Cairo. {SITE.intro} Here is one inbox</>} />
        <WorkList />
        <About />
        <Repos initial={null} />
      </main>
      <Contact />
    </>
  );
}
