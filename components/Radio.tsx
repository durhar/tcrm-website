import { radio } from "@/content/site";
import { Icon } from "./Icon";
import { Placeholder } from "./Placeholder";

export function Radio() {
  return (
    <section className="radio">
      <div className="wrap radio-row">
        <div>
          <h2>TCRM Radio</h2>
          <p>Worship, prayer and teaching to carry with you.</p>
        </div>
        {radio.url ? (
          <audio controls preload="none" src={radio.url} aria-label="TCRM Radio" />
        ) : (
          <div className="radio-player">
            <span className="radio-play" aria-hidden="true"><Icon name="play" /></span>
            <div>
              <div className="radio-track" aria-hidden="true" />
              <Placeholder>radio audio link</Placeholder>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
