import { features } from "@/content/site";
import { Icon } from "./Icon";
import { PageLink } from "./PageLink";

export function Features() {
  return (
    <section className="features" aria-label="Ways to join in">
      <ul className="wrap cards">
        {features.map((card) => (
          <li key={card.title} className="card art reveal">
            <span className={`card-art ${card.icon}`}><Icon name={card.icon} /></span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
            <PageLink href={card.href} className="more">
              Learn more<span className="sr"> about {card.title}</span>
            </PageLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
