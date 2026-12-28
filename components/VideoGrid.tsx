import { serviceDate } from "@/lib/dates";
import { getRecentVideos } from "@/lib/youtube";
import { VideoCard } from "./VideoCard";

export async function VideoGrid() {
  const videos = await getRecentVideos();
  return (
    <ul className="cards videos">
      {videos.map((video) => <VideoCard key={video.id} id={video.id} title={video.title} date={serviceDate(video.published)} />)}
    </ul>
  );
}
