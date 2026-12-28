import { Announcement } from "@/components/Announcement";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Give } from "@/components/Give";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Notice } from "@/components/Notice";
import { Radio } from "@/components/Radio";
import { Schedule } from "@/components/Schedule";
import { ServiceTimes } from "@/components/ServiceTimes";
import { Verse } from "@/components/Verse";
import { WatchServices } from "@/components/WatchServices";
import { Welcome } from "@/components/Welcome";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Announcement />
      <Header />
      <main id="main">
        <Hero />
        <ServiceTimes />
        <WatchServices />
        <Welcome />
        <Features />
        <Schedule />
        <Verse />
        <Give />
        <Radio />
        <Location />
      </main>
      <Footer />
      <Notice />
    </>
  );
}
