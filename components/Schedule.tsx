import { schedule, zoom } from "@/content/site";
import { Icon } from "./Icon";

const letters = ["S", "M", "T", "W", "T", "F", "S"];

export function Schedule() {
  return (
    <section className="schedule" id="prayer-times">
      <div className="wrap schedule-row">
        <div>
          <h2>Pray with us through the week</h2>
          <p>Join from home, by Zoom or by phone. Everyone is welcome, and you can simply listen.</p>
          <a className="button navy" href={zoom.link} target="_blank" rel="noopener">Join on Zoom</a>
          <div className="dial-in">
            <h3><Icon name="phone" />Or join by phone</h3>
            <ol>
              <li><span>Dial</span><a href={zoom.phoneLink}>{zoom.phone}</a></li>
              <li><span>Enter the meeting ID, then #</span><strong>{zoom.meetingId} #</strong></li>
              <li><span>If asked for a participant ID, press</span><strong>#</strong></li>
            </ol>
          </div>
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
