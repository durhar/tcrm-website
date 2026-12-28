"use client";
import { useState } from "react";
import { Icon } from "./Icon";
import { VideoPoster } from "./VideoPoster";

type Props = { id: string; title: string; date: string; image: string };
const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** A clickable video picture. The YouTube player loads only when someone presses play. */
export function VideoCard({ id, title, date, image }: Props) {
  const [playing, setPlaying] = useState(false);
  const words = (
    <>
      <strong>{title}</strong>
      <span className="video-date">{date}</span>
    </>
  );
  if (playing) {
    return (
      <div className="video-card">
        <span className="embed">
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </span>
        {words}
      </div>
    );
  }
  const face = (
    <>
      <span className="embed embed-face video">
        <VideoPoster />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" loading="lazy" className={image.startsWith("https:") ? "poster remote" : "poster"} />
        <span className="embed-icon"><Icon name="play" /></span>
      </span>
      <span className="sr">{preview ? "Watch on YouTube: " : "Play video: "}</span>
      {words}
    </>
  );
  // The private preview cannot load other websites inside the page, so it links out.
  return preview ? (
    <a className="video-card" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener">{face}</a>
  ) : (
    <button type="button" className="video-card" onClick={() => setPlaying(true)}>{face}</button>
  );
}
