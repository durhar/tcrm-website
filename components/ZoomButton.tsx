"use client";
import { joinByZoom } from "@/content/site";
import { notify } from "@/lib/notify";

export function ZoomButton({ label, className = "button navy" }: { label: string; className?: string }) {
  return joinByZoom.href ? (
    <a className={className} href={joinByZoom.href}>{label}</a>
  ) : (
    <button type="button" className={className} onClick={() => notify("The church’s Zoom link and phone number go here.")}>{label}</button>
  );
}
