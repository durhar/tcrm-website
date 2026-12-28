"use client";
import { useState } from "react";
import { church } from "@/content/site";
import { Icon } from "./Icon";

type Props = { kind: "video" | "map"; title: string; src: string; link: string };
const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** A 16:9 frame that loads YouTube or Google Maps only when asked, to keep the page fast. */
export function Embed({ kind, title, src, link }: Props) {
  const [loaded, setLoaded] = useState(false);
  const video = kind === "video";
  const label = video ? "Play latest service" : "Show the map";

  if (loaded) {
    return (
      <div className="embed">
        <iframe
          src={video ? `${src}&autoplay=1` : src}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  const face = (
    <>
      <span className="embed-icon"><Icon name={video ? "play" : "pin"} /></span>
      <span className="embed-label">{preview ? (video ? "Watch on YouTube" : "Open in Google Maps") : label}</span>
      <span className="embed-sub">
        {preview ? `The ${video ? "video" : "map"} plays right here on the finished site`.replace("map plays", "map shows") : church.name}
      </span>
    </>
  );
  // The private preview cannot load other websites inside the page, so it links out.
  return preview ? (
    <a className={`embed embed-face ${kind}`} href={link} target="_blank" rel="noopener">{face}</a>
  ) : (
    <button type="button" className={`embed embed-face ${kind}`} onClick={() => setLoaded(true)}>{face}</button>
  );
}
