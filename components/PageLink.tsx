"use client";
import type { ReactNode } from "react";

type Props = { href: string; built: boolean; className?: string; onClick?: () => void; children: ReactNode };

/** A link that explains itself when the page behind it has not been built yet. */
export function PageLink({ href, built, className, onClick, children }: Props) {
  if (built) {
    return <a href={href} className={className} onClick={onClick}>{children}</a>;
  }
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
        notify("This page comes next, once the home page is approved.");
      }}
    >
      {children}
    </a>
  );
}

export function notify(message: string) {
  window.dispatchEvent(new CustomEvent("tcrm:notice", { detail: message }));
}
