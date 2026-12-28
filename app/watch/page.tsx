import type { Metadata } from "next";
import { LatestMessage } from "@/components/LatestMessage";
import { PageHero } from "@/components/PageHero";
import { Radio } from "@/components/Radio";
import { VideoGrid } from "@/components/VideoGrid";
import { youtube } from "@/content/site";

export const metadata: Metadata = {
  title: "Watch & Listen",
  description: "Watch our Sunday services live on YouTube, catch up on recent messages and worship, and listen to TCRM Radio.",
};
export const revalidate = 3600;

export default function WatchPage() {
  return (
    <>
      <PageHero id="watch-hero" subject="screen" title="Watch & Listen" text="Live every Sunday at 10:30 AM (Eastern Time)">
        <a className="button gold" href={youtube.live} target="_blank" rel="noopener">Watch Live on YouTube</a>
      </PageHero>
      <section className="dark">
        <div className="wrap narrow">
          <h2>Latest message</h2>
          <LatestMessage />
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="split-title">
            <h2>Earlier messages</h2>
            <a className="button navy" href={youtube.subscribe} target="_blank" rel="noopener">Subscribe on YouTube</a>
          </div>
          <VideoGrid kind="messages" />
          <h2 className="worship-title">Worship</h2>
          <VideoGrid kind="worship" />
        </div>
      </section>
      <Radio />
    </>
  );
}
