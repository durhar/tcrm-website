"use client";
import { type ReactNode, useEffect, useState } from "react";

/** Private preview only: shows one page at a time from a single file. */
export function PreviewPages({ pages }: { pages: Record<string, ReactNode> }) {
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    const follow = () => {
      const name = location.hash.slice(1) || "home";
      const target = document.getElementById(name);
      const owner = name in pages ? name : target?.closest<HTMLElement>("[data-page]")?.dataset.page;
      if (!owner) return;
      setCurrent(owner);
      window.dispatchEvent(new CustomEvent("tcrm:page", { detail: owner }));
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (name in pages) window.scrollTo({ top: 0, behavior: "instant" });
          else target?.scrollIntoView({ behavior: "instant" });
        }),
      );
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [pages]);
  return Object.entries(pages).map(([name, page]) => (
    <div key={name} data-page={name} hidden={name !== current}>{page}</div>
  ));
}
