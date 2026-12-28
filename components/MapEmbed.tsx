"use client";
import { useState } from "react";
import picture from "@/content/photos/church-map.webp";
import { church, map } from "@/content/site";
import { Icon } from "./Icon";

const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

/** A map picture centred on the church. Google Maps loads only when asked, to keep the page fast. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  const place = `${church.street}, Oshawa`;
  if (loaded) {
    return (
      <div className="embed">
        <iframe src={map.embed} title={`Map to ${place}`} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div>
    );
  }
  const face = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={picture.src} width={picture.width} height={picture.height} alt={`Street map showing ${place}`} loading="lazy" />
      <span className="embed-icon"><Icon name="pin" /></span>
      <span className="embed-caption">
        <strong>{place}</strong>
        <span>{preview ? "Open in Google Maps" : "Move and zoom the map"}</span>
      </span>
    </>
  );
  // The private preview cannot load other websites inside the page, so it links out.
  return preview ? (
    <a className="embed embed-face map" href={map.directions} target="_blank" rel="noopener">{face}</a>
  ) : (
    <button type="button" className="embed embed-face map" onClick={() => setLoaded(true)}>{face}</button>
  );
}
