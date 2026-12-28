import { getLatestMessage } from "@/lib/youtube";
import { Embed } from "./Embed";

/** The newest message from the church's channel, skipping worship-only videos. */
export async function LatestMessage() {
  const video = await getLatestMessage();
  return (
    <Embed
      kind="video"
      title={video.title}
      src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
      link={`https://www.youtube.com/watch?v=${video.id}`}
      thumbnail={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
    />
  );
}
