const zone = "America/Toronto";

/** Today's date in Oshawa as year-month-day. */
export const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(new Date());

export function eventDate(date: string) {
  const day = new Date(`${date}T12:00:00Z`);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", ...options }).format(day);
  return {
    weekday: part({ weekday: "long" }),
    month: part({ month: "short" }).replace(".", ""),
    day: part({ day: "numeric" }),
  };
}

/** Services are often posted just after midnight, so count the small hours as the day before. */
export const serviceDate = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: zone, dateStyle: "long" }).format(Date.parse(iso) - 6 * 60 * 60 * 1000);
