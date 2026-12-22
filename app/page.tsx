import Hero from "@/components/Hero";
import Programme from "@/components/Programme";
import Curriculum from "@/components/Curriculum";
import Safeguarding from "@/components/Safeguarding";
import SectionStage from "@/components/SectionStage";

const HOMEPAGE_SECTIONS = ["hero", "programme", "journey", "safeguarding"];

export default function Home() {
  return (
    <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
      <Hero />
      <Programme />
      <Curriculum />
      <Safeguarding />
    </SectionStage>
  );
}
