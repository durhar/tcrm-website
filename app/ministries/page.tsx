import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { SiteForm } from "@/components/SiteForm";
import { ministries } from "@/content/pages";

export const metadata: Metadata = {
  title: "Ministries",
  description: "Prayer, kids, outreach and leadership training at Toronto Church on the Rock Ministries in Oshawa. Send us a prayer request.",
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero id="ministries-hero" subject="tree" title="Ministries" text="Find a place to pray, grow and serve." />
      <section>
        <ul className="wrap cards two wide-cards">
          {ministries.map((ministry) => (
            <li key={ministry.title} className="card reveal">
              <span className="card-icon"><Icon name={ministry.icon} /></span>
              <div>
                <h2>{ministry.title}</h2>
                <p>{ministry.text}</p>
                <PageLink className="more" href={ministry.href}>{ministry.link}</PageLink>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="form-section">
        <div className="wrap narrow">
          <SiteForm
            id="prayer-request"
            title="How can we pray for you?"
            intro="Your request goes to our prayer team by email. If you are in danger, please call 911."
            button="Send prayer request"
            fields={[
              { name: "name", label: "Your name", optional: true, autoComplete: "name" },
              { name: "email", label: "Email, if you would like a reply", type: "email", optional: true, autoComplete: "email" },
              { name: "request", label: "Your prayer request", type: "textarea" },
              { name: "confidential", label: "Keep this confidential to the pastor", type: "checkbox", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
