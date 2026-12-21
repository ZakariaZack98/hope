import Hero from "@/components/Hero";
import Curriculum from "@/components/Curriculum";
import SectionStage from "@/components/SectionStage";

const HOMEPAGE_SECTIONS = ["hero", "journey"];

export default function Home() {
  return (
    <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
      <Hero />
      <Curriculum />
    </SectionStage>
  );
}
