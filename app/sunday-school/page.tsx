import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { SiteForm } from "@/components/SiteForm";
import { sundaySchool } from "@/content/pages";

export const metadata: Metadata = {
  title: "Sunday School",
  description: "Sunday School for children and teens, Sundays from 11:30 AM to 12:00 PM in Oshawa. Age groups, what children learn and a contact form for parents.",
};

export default function SundaySchoolPage() {
  return (
    <>
      <PageHero id="school-hero" subject="lambs" title="Sunday School" text="Sundays, 11:30 AM to 12:00 PM. A happy, caring place for children to meet Jesus.">
        <a className="button gold" href="#parents">Ask a question</a>
      </PageHero>
      <section>
        <div className="wrap">
          <h2>A group for every age</h2>
          <ul className="cards groups">
            {sundaySchool.groups.map((group) => (
              <li key={group.name} className="card art reveal"><span className={`card-art ${group.icon}`}><Icon name={group.icon} /></span><h3>{group.name}</h3><p className="who">{group.ages}</p><p>{group.text}</p></li>
            ))}
          </ul>
          <Placeholder>class names and ages</Placeholder>
        </div>
      </section>
      <section className="form-section">
        <div className="wrap form-row">
          <div>
            <h2>What children learn</h2>
            <ul className="learn">{sundaySchool.learn.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
          </div>
          <SiteForm
            id="parents"
            title="For parents"
            intro="Ask us anything about Sunday School. Please leave medical details for when we talk in person."
            button="Send to the team"
            fields={[
              { name: "name", label: "Your name", autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "phone", label: "Phone", type: "tel", optional: true, autoComplete: "tel" },
              { name: "group", label: "Age group", type: "select", options: [...sundaySchool.groups.map((group) => group.name), "Not sure"] },
              { name: "message", label: "Your question", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
