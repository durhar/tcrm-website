import { announcement } from "@/content/site";
import { PageLink } from "./PageLink";

export function Announcement() {
  if (!announcement.show) return null;
  return (
    <aside className="announcement" aria-label="Announcement">
      <p>
        {announcement.text}{" "}
        {announcement.href.startsWith("http") ? (
          <a href={announcement.href} target="_blank" rel="noopener">{announcement.linkText}</a>
        ) : (
          <PageLink href={announcement.href}>{announcement.linkText}</PageLink>
        )}
      </p>
    </aside>
  );
}
