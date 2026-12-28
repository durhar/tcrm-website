import { announcement } from "@/content/site";

export function Announcement() {
  if (!announcement.show) return null;
  return (
    <aside className="announcement" aria-label="Announcement">
      <p>
        {announcement.text} <a href={announcement.href}>{announcement.linkText}</a>
      </p>
    </aside>
  );
}
