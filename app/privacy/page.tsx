import type { Metadata } from "next";
import { PageLink } from "@/components/PageLink";
import { Placeholder } from "@/components/Placeholder";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website collects, how Toronto Church on the Rock Ministries uses it, and how to have it removed.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="dark plain-hero"><div className="wrap prose"><h1>Privacy</h1></div></section>
    <section>
      <div className="wrap prose">
        <Placeholder>draft for the church to review before launch</Placeholder>
        <h2>What you send us</h2>
        <p>When you fill in a form, we receive what you type, such as your name, email address and message. We use it only to answer you, pray for you, plan for your visit or arrange for you to volunteer. Forms are handled by Netlify, the company that hosts this website, and emailed to the church.</p>
        <h2>Prayer requests</h2>
        <p>Prayer requests arrive in the church’s email inbox and are shared with our prayer team. If you tick the confidential box, we pass yours to the pastor and do not share it with the prayer team.</p>
        <h2>Church news</h2>
        <p>We email you church news only if you ask us to. You can stop at any time by replying to one of our emails or contacting us.</p>
        <h2>Giving</h2>
        <p>Gifts are made on the websites of Benevity and CanadaHelps or through your bank. This website never sees your payment details.</p>
        <h2>Videos and maps</h2>
        <p>YouTube videos and Google Maps load inside the page only when you choose to open them. Video pictures also come from YouTube. Google’s own privacy rules apply to these.</p>
        <h2>Your choices</h2>
        <p>To see, correct or remove what we hold about you, <PageLink href="/contact">contact us</PageLink>.</p>
      </div>
    </section>
    </>
  );
}
