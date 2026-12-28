import a from "@/content/photos/videos/z97xWUcSIbk.webp";
import b from "@/content/photos/videos/A5Ps02DaAiM.webp";
import c from "@/content/photos/videos/FoN8KBgtrYY.webp";
import d from "@/content/photos/videos/k7T3Qanr_qo.webp";
import e from "@/content/photos/videos/w4_-JSYVxqQ.webp";
import f from "@/content/photos/videos/EUoLXOVYBus.webp";

// Pictures for the saved videos in content/site.ts. Newer videos use the picture on YouTube.
const saved: Record<string, string> = {
  z97xWUcSIbk: a.src,
  A5Ps02DaAiM: b.src,
  FoN8KBgtrYY: c.src,
  k7T3Qanr_qo: d.src,
  "w4_-JSYVxqQ": e.src,
  EUoLXOVYBus: f.src,
};

export const thumbnail = (id: string) => saved[id] ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
