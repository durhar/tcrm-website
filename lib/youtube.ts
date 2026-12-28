import { recentVideos, youtube } from "@/content/site";

export type Video = { id: string; title: string; published: string };

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => entities[name]);

export function parseFeed(xml: string): Video[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
    const pick = (tag: string) => entry.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1] ?? "";
    const id = pick("yt:videoId");
    return /^[\w-]{11}$/.test(id) ? [{ id, title: decode(pick("title")), published: pick("published") }] : [];
  });
}

/** The newest videos from the church's channel, refreshed every hour. */
export async function getRecentVideos(count = 6): Promise<Video[]> {
  try {
    const response = await fetch(youtube.feed, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (response.ok) {
      const videos = parseFeed(await response.text());
      if (videos.length > 0) return videos.slice(0, count);
    }
  } catch {
    // YouTube could not be reached, so use the saved list.
  }
  return recentVideos.slice(0, count);
}

/** The newest videos, sorted into messages and worship. */
export async function getVideos() {
  const videos = await getRecentVideos(15);
  const isWorship = (video: Video) => /^\s*worship/i.test(video.title);
  return { messages: videos.filter((video) => !isWorship(video)), worship: videos.filter(isWorship) };
}
