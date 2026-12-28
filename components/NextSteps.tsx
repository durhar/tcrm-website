import { church, giving, map } from "@/content/site";
import { PageLink } from "./PageLink";

/** The two next steps at the end of the home page. Details live on Contact and Give. */
export function NextSteps() {
  return (
    <section className="next-steps">
      <div className="wrap">
        <div className="panel visit">
          <h2>Join us this Sunday</h2>
          <address>{church.street}<br />{church.city}</address>
          <a className="button gold" href={map.directions} target="_blank" rel="noopener">Get directions</a>
        </div>
        <div className="panel giving">
          <h2>Give</h2>
          <p>Every gift helps us share God’s love in Oshawa and beyond.</p>
          <PageLink className="button navy" href="/give">See ways to give</PageLink>
        </div>
      </div>
    </section>
  );
}
