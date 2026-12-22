import Hero from "@/components/Hero";
import Programme from "@/components/Programme";
import Curriculum from "@/components/Curriculum";
import Safeguarding from "@/components/Safeguarding";
import Orientation from "@/components/Orientation";
import SectionStage from "@/components/SectionStage";
import FeesAndSeats from "@/components/FeesAndSeats";

const HOMEPAGE_SECTIONS = [
  "hero",
  "programme",
  "journey",
  "safeguarding",
  "fees-and-seats",
  "orientation",
];

export default function Home() {
  return (
    <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
      <Hero />
      <Programme />
      <Curriculum />
      <Safeguarding />
      <FeesAndSeats/>
      <Orientation />
    </SectionStage>
  );
}
