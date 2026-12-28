import { serviceDate } from "@/lib/dates";
import { thumbnail } from "@/lib/thumbnails";
import { getVideos } from "@/lib/youtube";
import { VideoCard } from "./VideoCard";

/** The newest message from the church's channel, skipping worship-only videos. */
export async function LatestMessage() {
  const [video] = (await getVideos()).messages;
  if (!video) return null;
  return (
    <div className="latest">
      <VideoCard id={video.id} title={video.title} date={serviceDate(video.published)} image={thumbnail(video.id)} />
    </div>
  );
}
