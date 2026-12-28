"use client";
import { useEffect, useRef, useState } from "react";
import { church, nav } from "@/content/site";
import { useCurrentPage } from "@/lib/useCurrentPage";
import { PageLink } from "./PageLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const current = useCurrentPage();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header" id="top">
      <div className="wrap header-row">
        <PageLink className="brand" href="/" aria-label={`${church.name}, home`} onClick={close}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="38" r="19" fill="var(--gold)" />
            <path d="M29 8h6v10h9v6h-9v22h-6V24h-9v-6h9z" fill="var(--paper)" />
            <path d="M2 52c10-10 20-9 30-4s20 4 30-1c-3 9-15 15-30 15S5 60 2 52z" fill="#4a6ba3" />
          </svg>
          <span><b>Toronto Church</b> on the Rock</span>
        </PageLink>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span className="bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className="menu" data-open={open} aria-label="Main">
          <ul>
            {nav.map((link) => (
              <li key={link.label}>
                <PageLink href={link.href} aria-current={current === link.href ? "page" : undefined} onClick={close}>{link.label}</PageLink>
              </li>
            ))}
          </ul>
          <div className="menu-actions">
            <PageLink className="button light" href="/sunday-service#plan" onClick={close}>Join Us Sunday</PageLink>
            <PageLink className="button gold" href="/give" onClick={close}>Give</PageLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
