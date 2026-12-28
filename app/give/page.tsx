import type { Metadata } from "next";
import { Give } from "@/components/Give";
import { PageHero } from "@/components/PageHero";
import { church } from "@/content/site";

export const metadata: Metadata = {
  title: "Give",
  description: "Give to Toronto Church on the Rock Ministries through Benevity, CanadaHelps or Interac e-Transfer.",
};

export default function GivePage() {
  return (
    <>
      <PageHero id="give-hero" subject="loaves" title="Give" text="Every gift, large or small, helps us share God’s love in Oshawa and beyond." />
      <Give />
      <section className="band">
        <div className="wrap charity">
          <div>
            <h2>Our registered charity number</h2>
            <p className="charity-number">{church.charityNumber}</p>
          </div>
          <p>
            The Canada Revenue Agency gives every registered charity its own number. This one belongs to {church.name}.
            Use it to find us on Benevity, and to be sure your gift goes to the right church, since others have similar names.
          </p>
        </div>
      </section>
      <section className="dark">
        <div className="wrap benevity">
          <div>
            <h2>Finding us on Benevity</h2>
            <p>Benevity is offered by some employers. If you are not sure whether yours takes part, ask your human resources team.</p>
          </div>
          <ol>
            <li>Sign in to your workplace giving account.</li>
            <li>Search for <strong>{church.name}</strong>, or for our charity number, <strong>{church.charityNumber}</strong>.</li>
            <li>Check that the address shown is in Oshawa, Ontario.</li>
            <li>Choose your gift, and look for an option to have your employer match it.</li>
          </ol>
        </div>
      </section>
      <section className="welcome">
        <div className="wrap">
          <h2>Your card and bank details are never entered on this website.</h2>
          <p>Each gift is made through Benevity, CanadaHelps or your own bank.</p>
        </div>
      </section>
    </>
  );
}
