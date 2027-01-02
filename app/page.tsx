import Hero from "@/components/Hero";
import Curriculum from "@/components/Curriculum";
import Safeguarding from "@/components/Safeguarding";
import Orientation from "@/components/Orientation";
import SectionStage from "@/components/SectionStage";
import SnapSection from "@/components/SnapSection";
import FeesAndSeats from "@/components/FeesAndSeats";
import WhatYouGetSection from "@/components/hope/WhatYouGetSection";
import MissionAndGovernanceSection from "@/components/hope/MissionAndGovernanceSection";

// হোমপেজের স্ক্রল-স্টেজ সেকশনগুলোর ক্রম (প্রতিটি মূল সেকশনে স্মুথ স্ক্রল-স্ন্যাপ ট্রানজিশন)
const HOMEPAGE_SECTIONS = [
  "hero",
  "benefits",
  "mission-governance",
  "fees-and-seats",
  "orientation",
];

export default function Home() {
  return (
    <SectionStage sectionIds={HOMEPAGE_SECTIONS}>
      {/* হিরো ও ১৬-সপ্তাহের জার্নি একসাথে স্ক্রলযোগ্য (scroll-snap ছাড়া) */}
      <Hero>
        <Curriculum />
      </Hero>
      {/* স্টুডেন্ট বেনিফিটস ও সেফগার্ডিং একই স্ক্রলযোগ্য স্টেজের ভেতর সংযুক্ত */}
      <SnapSection
        id="benefits"
        scrollable
        className="bg-[#FFF5F7] pt-[62px] lg:pt-[72px]"
      >
        <WhatYouGetSection />
        <Safeguarding />
      </SnapSection>
      {/* মিশন ও গভর্নেন্স নিজস্ব স্ক্রল-স্ন্যাপ স্টেজ (ভেতরে স্বাভাবিকভাবে স্ক্রলযোগ্য) */}
      <SnapSection
        id="mission-governance"
        scrollable
        className="bg-[#FFF5F7] pt-[62px] lg:pt-[72px]"
      >
        <MissionAndGovernanceSection id="mission-governance-content" />
      </SnapSection>
      <FeesAndSeats />
      <Orientation />
    </SectionStage>
  );
}