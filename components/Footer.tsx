import { church, facebook, features, nav, youtube } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";
import { PageLink } from "./PageLink";

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer-row">
        <div>
          <Logo size={132} />
          <p className="footer-name">{church.name}</p>
          <address>{church.street}<br />{church.city}</address>
          <div className="socials">
          <a className="social" href={youtube.channel} target="_blank" rel="noopener"><Icon name="youtube" />YouTube</a>
          <a className="social" href={facebook} target="_blank" rel="noopener"><Icon name="facebook" />Facebook</a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul>
            {nav.map((link) => <li key={link.label}><PageLink href={link.href}>{link.label}</PageLink></li>)}
            <li><PageLink href="/give">Give</PageLink></li>
            {features.map((page) => <li key={page.title}><PageLink href={page.href}>{page.title}</PageLink></li>)}
            <li><PageLink href="/ministries#volunteer">Volunteer</PageLink></li>
          </ul>
        </nav>
        <Newsletter />
      </div>
      <p className="wrap legal"><span>Registered charity number {church.charityNumber}</span> <PageLink href="/privacy">Privacy</PageLink></p>
    </footer>
  );
}
