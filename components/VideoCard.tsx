"use client";
import { useState } from "react";
import { Icon } from "./Icon";
import { VideoPoster } from "./VideoPoster";

const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export function VideoCard({ id, title, date }: { id: string; title: string; date: string }) {
  const [playing, setPlaying] = useState(false);
  const play = <span className="embed-icon"><Icon name="play" /></span>;
  const poster = <VideoPoster worship={/^\s*worship/i.test(title)} />;
  return (
    <li>
      {playing ? (
        <div className="embed">
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      ) : preview ? (
        <a className="embed embed-face video" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener" aria-label={`Watch ${title} on YouTube`}>{poster}{play}</a>
      ) : (
        <button type="button" className="embed embed-face video" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
          {poster}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="poster" />
          {play}
        </button>
      )}
      <h3>{title}</h3>
      <p>{date}</p>
    </li>
  );
}
