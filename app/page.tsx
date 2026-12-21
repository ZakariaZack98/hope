import Hero from "@/components/Hero";
import Programme from "@/components/Programme";
import Curriculum from "@/components/Curriculum";
import SectionStage from "@/components/SectionStage";

const HOMEPAGE_SECTIONS = ["hero", "programme", "journey"];

export default function Home() {
  return (
    <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
      <Hero />
      <Programme />
      <Curriculum />
    </SectionStage>
  );
}

