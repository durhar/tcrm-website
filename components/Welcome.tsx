import { welcome } from "@/content/site";
import { PageLink } from "./PageLink";

export function Welcome() {
  return (
    <section className="welcome">
      <div className="wrap">
        <h2>{welcome.lead}</h2>
        <p>{welcome.text}</p>
        <PageLink className="button navy" href="/about">More about us</PageLink>
      </div>
    </section>
  );
}
