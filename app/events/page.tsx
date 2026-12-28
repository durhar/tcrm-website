import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Schedule } from "@/components/Schedule";
import { events } from "@/content/pages";
import { eventDate, today } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming events and weekly prayer meetings at Toronto Church on the Rock Ministries in Oshawa.",
};
export const revalidate = 3600;

export default function EventsPage() {
  const now = today();
  const upcoming = events.filter((event) => event.date >= now).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHero id="events-hero" title="Events" text="Gather with us on Sundays, through the week and on special days." />
      <section>
        <div className="wrap narrow">
          <h2>Coming up</h2>
          {upcoming.length === 0 && <p className="empty">No special events right now. Join us any Sunday at 10:30 AM.</p>}
          <ul className="events">
            {upcoming.map((event) => {
              const date = eventDate(event.date);
              return (
                <li key={event.date + event.title}>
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
      <Schedule />
    </>
  );
}
