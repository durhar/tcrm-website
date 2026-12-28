import { LatestMessage } from "./LatestMessage";
import { PageLink } from "./PageLink";

export function WatchServices() {
  return (
    <section className="watch dark">
      <div className="wrap watch-row">
        <div>
          <h2>Watch Our Services</h2>
          <p>Missed a Sunday? Click the picture to watch our latest message.</p>
          <PageLink className="button gold" href="/watch">More messages and worship</PageLink>
        </div>
        <LatestMessage />
      </div>
    </section>
  );
}
