import { church, features, nav, youtube } from "@/content/site";
import { Icon } from "./Icon";
import { Newsletter } from "./Newsletter";
import { PageLink } from "./PageLink";

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">{church.name}</p>
          <address>{church.street}<br />{church.city}</address>
          <a className="social" href={youtube.channel} target="_blank" rel="noopener"><Icon name="youtube" />YouTube</a>
        </div>
        <nav aria-label="Footer">
          <ul>
            {nav.map((link) => <li key={link.label}><PageLink href={link.href}>{link.label}</PageLink></li>)}
            <li><PageLink href="/give">Give</PageLink></li>
            {features.map((page) => <li key={page.title}><PageLink href={page.href}>{page.title}</PageLink></li>)}
          </ul>
        </nav>
        <Newsletter />
      </div>
      <p className="wrap legal">Registered charity number {church.charityNumber} <PageLink href="/privacy">Privacy</PageLink></p>
    </footer>
  );
}
