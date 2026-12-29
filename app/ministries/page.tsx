import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { ministries, volunteer } from "@/content/pages";

export const metadata: Metadata = {
  title: "Ministries",
  description: "Prayer, kids, outreach and leadership training at Toronto Church on the Rock Ministries in Oshawa. Volunteer with us or send a prayer request.",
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
      <section className="dark volunteer">
        <div className="wrap form-row">
          <div>
            <h2>{volunteer.title}</h2>
            <p>{volunteer.text}</p>
            <h3>Ways you could help</h3>
            <ul>
              {volunteer.areas.map((area) => <li key={area}><Icon name="check" />{area}</li>)}
            </ul>
            {volunteer.placeholder && <Placeholder>please confirm where you need volunteers</Placeholder>}
          </div>
          <SiteForm
            id="volunteer"
            title="Reach out to us"
            intro="We will reply by email or phone."
            button="Reach out"
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel" },
              { name: "area", label: "Where would you like to help?", type: "select", options: ["Wherever I am needed", ...volunteer.areas] },
              { name: "about", label: "Anything you would like us to know?", type: "textarea", optional: true },
            ]}
          />
        </div>
      </section>
      <section className="form-section">
        <div className="wrap narrow">
          <SiteForm
            id="prayer-request"
            title="How can we pray for you?"
            intro="Your request goes to the church by email and is shared with our prayer team. If you are in danger, please call 911."
            button="Send prayer request"
            fields={[
              { name: "name", label: "Your name", optional: true, autoComplete: "name" },
              { name: "email", label: "Email, if you would like a reply", type: "email", optional: true, autoComplete: "email" },
              { name: "request", label: "Your prayer request", type: "textarea" },
              { name: "confidential", label: "Please share this only with the pastor", type: "checkbox", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
