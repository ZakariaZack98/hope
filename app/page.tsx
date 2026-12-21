import Hero from "@/components/Hero";
import Programme from "@/components/Programme";
import Curriculum from "@/components/Curriculum";
import SectionStage from "@/components/SectionStage";
import LoadingScreen from "@/components/LoadingScreen";

const HOMEPAGE_SECTIONS = ["hero", "programme", "journey"];

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
        <Hero />
        <Programme />
        <Curriculum />
      </SectionStage>
    </>
  );
}

