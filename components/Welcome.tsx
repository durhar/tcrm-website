import { welcome } from "@/content/site";
import { about } from "@/content/pages";
import { PageLink } from "./PageLink";
import { PastorPhoto } from "./PastorPhoto";

export function Welcome() {
  return (
    <section className="welcome-home">
      <div className="wrap welcome-row">
        <figure className="reveal">
          <PastorPhoto />
          <figcaption>Pastor {about.pastor.name}</figcaption>
        </figure>
        <div>
          <h2>{welcome.lead}</h2>
          <p>{welcome.text}</p>
          <PageLink className="button navy" href="/about">More about us</PageLink>
        </div>
      </div>
    </section>
  );
}
