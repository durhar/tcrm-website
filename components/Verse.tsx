import verses from "@/content/verses.json";
import { today } from "@/lib/dates";
import { verseFor } from "@/lib/verses";
import { DailyVerse } from "./DailyVerse";

export function Verse() {
  return (
    <section className="verse dark">
      <DailyVerse initial={verseFor(today(), verses)} />
    </section>
  );
}
