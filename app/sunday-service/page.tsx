import type { Metadata } from "next";
import { Embed } from "@/components/Embed";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { sundayService } from "@/content/pages";
import { church, youtube } from "@/content/site";

export const metadata: Metadata = {
  title: "Sunday Service",
  description: "Join us Sundays from 10:30 AM to 12:00 PM at 890 Simcoe Street South, Oshawa. What to expect, common questions and how to plan your visit.",
};

export default function SundayServicePage() {
  return (
    <>
      <PageHero id="service-hero" title="Sunday Service" text={`Sundays, 10:30 AM to 12:00 PM, at ${church.street}, Oshawa.`}>
        <a className="button gold" href="#plan">Plan Your Visit</a>
        <a className="button outline" href={youtube.live} target="_blank" rel="noopener">Watch Live on YouTube</a>
      </PageHero>
      <section>
        <div className="wrap">
          <h2>What to expect</h2>
          <ul className="points four">
            {sundayService.expect.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="dark watch">
        <div className="wrap watch-row">
          <div>
            <h2>Can’t make it in person? Join us online</h2>
            <p>We stream live on YouTube every Sunday at 10:30 AM Eastern Time.</p>
            <a className="button gold" href={youtube.live} target="_blank" rel="noopener">Watch Live</a>
          </div>
          <Embed kind="video" title="Latest service from Toronto Church on the Rock" src={youtube.latestEmbed} link={youtube.channel} />
        </div>
      </section>
      <section>
        <div className="wrap form-row">
          <div>
            <h2>Good to know</h2>
            <div className="faq">
              {sundayService.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                  {item.placeholder && <Placeholder>please confirm this answer</Placeholder>}
                </details>
              ))}
            </div>
          </div>
          <SiteForm
            id="plan"
            title="Plan your visit"
            intro="Let us know you are coming and we will look out for you."
            button="Let us know"
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "guests", label: "Number of guests", type: "number" },
              { name: "questions", label: "Any questions?", type: "textarea", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
