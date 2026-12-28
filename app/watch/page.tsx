import type { Metadata } from "next";
import { Embed } from "@/components/Embed";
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
      <PageHero id="watch-hero" title="Watch & Listen" text="Live every Sunday at 10:30 AM (Eastern Time)">
        <a className="button gold" href={youtube.live} target="_blank" rel="noopener">Watch Live on YouTube</a>
      </PageHero>
      <section className="dark">
        <div className="wrap narrow">
          <h2>Latest service</h2>
          <Embed kind="video" title="Latest service from Toronto Church on the Rock" src={youtube.latestEmbed} link={youtube.channel} />
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="split-title">
            <h2>Recent videos</h2>
            <a className="button navy" href={youtube.subscribe} target="_blank" rel="noopener">Subscribe on YouTube</a>
          </div>
          <VideoGrid />
        </div>
      </section>
      <Radio />
    </>
  );
}
