import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { Placeholder } from "@/components/Placeholder";
import { events } from "@/content/pages";
import { eventDate, today } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming events at Toronto Church on the Rock Ministries in Oshawa.",
};
export const revalidate = 3600;

export default function EventsPage() {
  const now = today();
  const upcoming = events.filter((event) => event.date >= now).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHero id="events-hero" subject="lights" title="Events" text="Special days and gatherings at our church." />
      <section>
        <div className="wrap narrow">
          <h2>Coming up</h2>
          {upcoming.length === 0 && <p className="empty">No special events right now. Join us any Sunday at 10:30 AM.</p>}
          <ul className="events">
            {upcoming.map((event, i) => {
              const date = eventDate(event.date);
              return (
                <li key={event.date + event.title} className={i === 0 ? "next" : undefined}>
                  <time dateTime={event.date}><span>{date.month}</span><strong>{date.day}</strong></time>
                  <div>
                    <h3>{event.title}</h3>
                    <p className="when">{date.weekday}, {event.time}. {event.place}.</p>
                    <p>{event.text}</p>
                    {event.placeholder && <Placeholder>example event</Placeholder>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap band-row">
          <h2>We also pray together every week</h2>
          <PageLink className="button navy" href="/#prayer-times">See prayer times</PageLink>
        </div>
      </section>
    </>
  );
}
