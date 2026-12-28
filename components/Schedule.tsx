import { joinByZoom, schedule } from "@/content/site";
import { Placeholder } from "./Placeholder";
import { ZoomButton } from "./ZoomButton";

const letters = ["S", "M", "T", "W", "T", "F", "S"];

export function Schedule() {
  return (
    <section className="schedule" id="prayer-times">
      <div className="wrap schedule-row">
        <div>
          <h2>Pray with us through the week</h2>
          <p>Join from home, by Zoom or by phone. Everyone is welcome, and you can simply listen.</p>
          <ZoomButton label="Join by Zoom or phone" />
          {joinByZoom.placeholder && <Placeholder>Zoom link and phone number</Placeholder>}
        </div>
        <ul className="meetings">
          {schedule.map((meeting) => (
            <li key={meeting.name} className="reveal">
              <div>
                <h3>{meeting.name}</h3>
                <p>{meeting.when}</p>
              </div>
              <div className="days" aria-hidden="true">
                {letters.map((letter, i) => <span key={i} data-on={meeting.days[i] === 1}>{letter}</span>)}
              </div>
              <strong>{meeting.time}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
