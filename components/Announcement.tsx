import { announcement } from "@/content/site";
import { PageLink } from "./PageLink";

export function Announcement() {
  if (!announcement.show) return null;
  return (
    <aside className="announcement" aria-label="Announcement">
      <p>
        {announcement.text} <PageLink href={announcement.href}>{announcement.linkText}</PageLink>
      </p>
    </aside>
  );
}
