import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { PastorPhoto } from "@/components/PastorPhoto";
import { about } from "@/content/pages";

export const metadata: Metadata = {
  title: "About Us",
  description: "Our vision, our statement of faith and our Pastor at Toronto Church on the Rock Ministries, a multicultural, non-denominational church in Oshawa.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero id="about-hero" subject="cross" title="About Us" text="A church family from many cultures, following Jesus together in Oshawa." />
      <section className="pastor" id="pastor">
        <div className="wrap pastor-row">
          <div className="pastor-side">
            <PastorPhoto />
            <h2>Pastor</h2>
            <p className="pastor-name">{about.pastor}</p>
            <PageLink className="button navy" href="/watch">Watch recent messages</PageLink>
          </div>
          <div>
            <div className="vision">
              <h2>{about.vision.title}</h2>
              <p className="vision-quote">“{about.vision.quote}”</p>
              {about.vision.text.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className="faith">
              <h2>{about.faith.title}</h2>
              <h3>{about.faith.subtitle}</h3>
              <ul>
                {about.faith.beliefs.map((belief) => <li key={belief}><Icon name="check" /><span>{belief}</span></li>)}
              </ul>
            </div>
          </div>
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
