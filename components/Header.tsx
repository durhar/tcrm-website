"use client";
import { useEffect, useRef, useState } from "react";
import { church, nav } from "@/content/site";
import { useCurrentPage } from "@/lib/useCurrentPage";
import { Logo } from "./Logo";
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
          <Logo size={62} />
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
