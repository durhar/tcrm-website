import { Features } from "@/components/Features";
import { Give } from "@/components/Give";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Radio } from "@/components/Radio";
import { Schedule } from "@/components/Schedule";
import { ServiceTimes } from "@/components/ServiceTimes";
import { Verse } from "@/components/Verse";
import { WatchServices } from "@/components/WatchServices";
import { Welcome } from "@/components/Welcome";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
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
    </>
  );
}
