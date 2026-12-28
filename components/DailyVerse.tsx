"use client";
import { useEffect, useState } from "react";
import { today } from "@/lib/dates";
import { verseFor } from "@/lib/verses";

export type Verse = { date: string; text: string; reference: string };

/** Shows today's verse and changes it at midnight, Oshawa time. */
export function DailyVerse({ initial }: { initial: Verse }) {
  const [verse, setVerse] = useState(initial);
  useEffect(() => {
    const update = async () => {
      const date = today();
      if (date === verse.date) return;
      // The full list is only downloaded when the page was made on an earlier day.
      const list = (await import("@/content/verses.json")).default;
      setVerse(verseFor(date, list));
    };
    const safely = () => void update().catch(() => {});
    safely();
    const timer = setInterval(safely, 60_000);
    return () => clearInterval(timer);
  }, [verse.date]);

  return (
    <figure className="wrap verse-of-day">
      <h2>Verse of the Day</h2>
      <blockquote>{verse.text}</blockquote>
      <figcaption>{verse.reference} (KJV)</figcaption>
    </figure>
  );
}
