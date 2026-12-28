import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { Placeholder } from "@/components/Placeholder";
import { about } from "@/content/pages";
import { welcome } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are, what we believe and who leads Toronto Church on the Rock Ministries, a multicultural, non-denominational church in Oshawa.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero id="about-hero" title="About Us" text="A church family from many cultures, following Jesus together in Oshawa." />
      <section className="welcome">
        <div className="wrap">
          <h2>{welcome.lead}</h2>
          <p>{welcome.text}</p>
        </div>
      </section>
      <section className="dark">
        <div className="wrap">
          <h2>What we believe</h2>
          <ul className="points">
            {about.beliefs.map((belief) => <li key={belief.title}><h3>{belief.title}</h3><p>{belief.text}</p></li>)}
          </ul>
          <Placeholder>your full statement of beliefs</Placeholder>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Our leaders</h2>
          <ul className="cards leaders">
            {about.leaders.map((leader) => (
              <li key={leader.name} className="card reveal">
                <div className="portrait" role="img" aria-label={`Photo of ${leader.name} to be added`}>
                  {leader.name.split(" ").map((word) => word[0]).join("")}
                </div>
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
              </li>
            ))}
          </ul>
          <Placeholder>photos, titles and short introductions</Placeholder>
        </div>
      </section>
      <section className="band">
        <div className="wrap band-row">
          <h2>Come and meet us</h2>
          <PageLink className="button navy" href="/sunday-service#plan">Plan Your Visit</PageLink>
        </div>
      </section>
    </>
  );
}
