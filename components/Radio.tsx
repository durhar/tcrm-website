import { radio } from "@/content/site";
import { Icon } from "./Icon";
import { Placeholder } from "./Placeholder";

const wave = Array.from({ length: 40 }, (_, i) => Math.round(50 + 22 * Math.sin(i * 0.9) + 18 * Math.sin(i * 0.37 + 1)));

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
              <div className="radio-wave" aria-hidden="true">{wave.map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div>
              <Placeholder>radio audio link</Placeholder>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
