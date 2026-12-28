import type { Verse } from "@/components/DailyVerse";

/** Picks one verse for a date (year-month-day), moving to the next each day. */
export function verseFor(date: string, verses: string[][]): Verse {
  const day = Math.floor(Date.parse(date) / 86_400_000);
  const [text, reference] = verses[day % verses.length];
  return { date, text, reference };
}
