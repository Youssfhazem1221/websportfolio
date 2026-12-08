import type { Metadata } from "next";
import Switcher from "@/components/variants/Switcher";

// The lab holds page layouts that are still being chosen between. Nothing here is indexed,
// and the whole folder goes once one layout becomes the home page.
export const metadata: Metadata = {
  title: "Layouts, Youssf Hazem",
  robots: { index: false, follow: false },
};

export default function LabLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      {/* room for the bar, so it never sits on the last line of a page */}
      <div aria-hidden className="h-20" />
      <Switcher />
    </>
  );
}
