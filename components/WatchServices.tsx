import { youtube } from "@/content/site";
import { LatestMessage } from "./LatestMessage";

export function WatchServices() {
  return (
    <section className="watch dark">
      <div className="wrap watch-row">
        <div>
          <h2>Watch Our Services</h2>
          <p>Live every Sunday at 10:30 AM Eastern Time. At any other time, catch up on our most recent worship and messages.</p>
          <a className="button gold" href={youtube.subscribe} target="_blank" rel="noopener">Subscribe on YouTube</a>
        </div>
        <LatestMessage />
      </div>
    </section>
  );
}
