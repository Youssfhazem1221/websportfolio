import { IBM_Plex_Serif } from "next/font/google";
import Letter from "@/components/variants/Letter";

// The same family as the rest of the site, in its serif cut: this layout is read, not scanned.
const serif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "500"], variable: "--serif" });

export default function LetterPage() {
  return (
    <div className={serif.variable}>
      <Letter />
    </div>
  );
}
