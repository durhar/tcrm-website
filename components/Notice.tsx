"use client";
import { useEffect, useState } from "react";

/** Short messages at the bottom of the screen, read aloud by screen readers. */
export function Notice() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (event: Event) => {
      setMessage((event as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(""), 5000);
    };
    window.addEventListener("tcrm:notice", show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("tcrm:notice", show);
    };
  }, []);
  return <div className="notice" role="status" data-show={message !== ""}>{message}</div>;
}
