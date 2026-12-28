"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The address of the page being shown, such as "/about". */
export function useCurrentPage() {
  const path = usePathname();
  const [previewPage, setPreviewPage] = useState("home");
  useEffect(() => {
    const follow = (event: Event) => setPreviewPage((event as CustomEvent<string>).detail);
    window.addEventListener("tcrm:page", follow);
    return () => window.removeEventListener("tcrm:page", follow);
  }, []);
  if (process.env.NEXT_PUBLIC_PREVIEW !== "1") return path;
  return previewPage === "home" ? "/" : `/${previewPage}`;
}
