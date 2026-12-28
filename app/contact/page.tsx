import type { Metadata } from "next";
import { Embed } from "@/components/Embed";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { church, contact, facebook, map, youtube } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Toronto Church on the Rock Ministries at 890 Simcoe Street South, Oshawa. Address, map, phone, email and message form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero id="contact-hero" subject="lighthouse" title="Contact" text="Have a question? We would love to hear from you." />
      <section>
        <div className="wrap form-row">
          <div className="details">
            <h2>Find us</h2>
            <address>{church.street}<br />{church.city}</address>
            <a className="button navy" href={map.directions} target="_blank" rel="noopener">Get directions</a>
            <h2>Call or write</h2>
            <p><a href={`tel:${contact.phone}`}>{contact.phone}</a></p>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            {contact.placeholder && <Placeholder>phone and email</Placeholder>}
            <p><a className="social" href={youtube.channel} target="_blank" rel="noopener"><Icon name="youtube" />Our YouTube channel</a></p>
            <p><a className="social" href={facebook} target="_blank" rel="noopener"><Icon name="facebook" />Our Facebook page</a></p>
          </div>
          <SiteForm
            id="contact-form"
            title="Send a message"
            intro="We will reply by email."
            button="Send message"
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "message", label: "Message", type: "textarea" },
            ]}
          />
        </div>
      </section>
      <section className="map-section">
        <div className="wrap">
          <Embed kind="map" title={`Map to ${church.street}, Oshawa`} src={map.embed} link={map.directions} />
        </div>
      </section>
    </>
  );
}
