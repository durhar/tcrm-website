import { serviceDate } from "@/lib/dates";
import { thumbnail } from "@/lib/thumbnails";
import { getVideos } from "@/lib/youtube";
import { VideoCard } from "./VideoCard";

/** Earlier messages, or worship videos. The newest message has its own place above. */
export async function VideoGrid({ kind }: { kind: "messages" | "worship" }) {
  const { messages, worship } = await getVideos();
  const videos = kind === "messages" ? messages.slice(1, 4) : worship.slice(0, 2);
  return (
    <ul className={`cards videos ${kind}`}>
      {videos.map((video) => (
        <li key={video.id}>
          <VideoCard
            id={video.id}
            title={video.title}
            date={serviceDate(video.published)}
            image={kind === "messages" ? thumbnail(video.id) : undefined}
          />
        </li>
      ))}
    </ul>
  );
}
