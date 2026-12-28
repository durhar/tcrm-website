import { scripture } from "@/content/site";
import verses from "@/content/verses.json";
import { today } from "@/lib/dates";
import { verseFor } from "@/lib/verses";
import { DailyVerse } from "./DailyVerse";

export function Verse() {
  return (
    <section className="verse dark">
      <div className="wrap verse-row">
        <figure className="reveal">
          <blockquote>{scripture.text}</blockquote>
          <figcaption>{scripture.reference}</figcaption>
        </figure>
        <DailyVerse initial={verseFor(today(), verses)} />
      </div>
    </section>
  );
}
