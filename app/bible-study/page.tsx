import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { ZoomButton } from "@/components/ZoomButton";
import { bibleStudy } from "@/content/pages";

export const metadata: Metadata = {
  title: "Bible Study",
  description: "Study the Bible with a small group from Toronto Church on the Rock Ministries, in person or online. See the current topic and sign up.",
};

export default function BibleStudyPage() {
  return (
    <>
      <PageHero id="study-hero" subject="bible" title="Bible Study" text="Read, ask questions and grow together. You do not need to know the Bible already.">
        <a className="button gold" href="#join">Join a group</a>
        <ZoomButton label="Join online" className="button outline" />
      </PageHero>
      <section className="band">
        <div className="wrap">
          <dl className="facts">
            {bibleStudy.details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}
          </dl>
          <Placeholder>day, time and place</Placeholder>
        </div>
      </section>
      <section>
        <div className="wrap form-row">
          <div>
            <h2>{bibleStudy.topic}</h2>
            <p className="lead">{bibleStudy.topicText}</p>
            <Placeholder>study topic</Placeholder>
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
