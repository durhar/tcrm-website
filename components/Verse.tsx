import { scripture, verseOfTheDay } from "@/content/site";
import { Placeholder } from "./Placeholder";

export function Verse() {
  return (
    <section className="verse dark">
      <div className="wrap verse-row">
        <figure className="reveal">
          <blockquote>{scripture.text}</blockquote>
          <figcaption>{scripture.reference}</figcaption>
        </figure>
        <div className="verse-card reveal">
          <h2>Verse of the Day</h2>
          <p>{verseOfTheDay.text}</p>
          <p className="verse-ref">{verseOfTheDay.reference}</p>
          {verseOfTheDay.placeholder && <Placeholder>daily verse</Placeholder>}
        </div>
      </div>
    </section>
  );
}
