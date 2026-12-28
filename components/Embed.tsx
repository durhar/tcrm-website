"use client";
import { useState } from "react";
import { church } from "@/content/site";
import { Icon } from "./Icon";
import { VideoPoster } from "./VideoPoster";

type Props = { kind: "video" | "map"; title: string; src: string; link: string; thumbnail?: string };
const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** A 16:9 frame that loads YouTube or Google Maps only when asked, to keep the page fast. */
export function Embed({ kind, title, src, link, thumbnail }: Props) {
  const [loaded, setLoaded] = useState(false);
  const video = kind === "video";

  if (loaded) {
    return (
      <div className="embed">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  const action = video ? (preview ? "Watch on YouTube" : "Play video") : preview ? "Open in Google Maps" : "Show the map";
  const face = (
    <>
      {video && <VideoPoster />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {thumbnail && !preview && <img className="poster" src={thumbnail} alt="" loading="lazy" />}
      <span className="embed-icon"><Icon name={video ? "play" : "pin"} /></span>
      <span className="embed-caption">
        <strong>{video ? title : `${church.street}, Oshawa`}</strong>
        <span>{action}</span>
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
