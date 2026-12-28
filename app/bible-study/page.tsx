import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PageLink } from "@/components/PageLink";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { bibleStudy } from "@/content/pages";
import { zoom } from "@/content/site";

export const metadata: Metadata = {
  title: "Bible Study",
  description: "Study the Bible with a small group from Toronto Church on the Rock Ministries, in person or online. See the current topic and sign up.",
};

export default function BibleStudyPage() {
  return (
    <>
      <PageHero id="study-hero" subject="bible" title="Bible Study" text="Read, ask questions and grow together. You do not need to know the Bible already.">
        <a className="button gold" href="#join">Join a group</a>
        <a className="button outline" href={zoom.link} target="_blank" rel="noopener">Join on Zoom</a>
      </PageHero>
      <section className="band">
        <div className="wrap">
          <dl className="facts">
            {bibleStudy.details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
          </dl>
          <Placeholder>day and time</Placeholder>
        </div>
      </section>
      <section>
        <div className="wrap form-row">
          <div>
            <h2>{bibleStudy.topic}</h2>
            <p className="lead">{bibleStudy.topicText}</p>
            <Placeholder>study topic</Placeholder>
            <p className="lead">Joining by phone? <PageLink href="/#prayer-times">See the dial-in steps</PageLink>. They are the same as for our prayer meetings.</p>
          </div>
          <SiteForm
            id="join"
            title="Join a group"
            intro="Tell us a little about yourself and we will be in touch."
            button="Sign up"
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "attend", label: "How would you like to join?", type: "select", options: ["In person", "Online", "Not sure yet"] },
              { name: "message", label: "Anything you would like us to know?", type: "textarea", optional: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
