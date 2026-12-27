import React from "react";
import Image from "next/image";
import Link from "next/link";
import MissionReveal from "./MissionReveal";
import DirectorsCarousel from "./DirectorsCarousel";

// মিশন পিলারের টাইপ সংজ্ঞা
export interface MissionPillar {
  id: string;
  title: string;
  description: string;
  icon: "book" | "kit" | "community";
}

// মিশন ও উদ্দেশ্যের ৩টি মূল স্তম্ভ
export const MISSION_PILLARS: MissionPillar[] = [
  {
    id: "practical-health-literacy",
    title: "Practical Health Literacy",
    description:
      "Scientific understanding of development, puberty, nutrition, and disease prevention.",
    icon: "book",
  },
  {
    id: "hands-on-skills",
    title: "Hands-On Skills",
    description:
      "Supervised training in basic first aid, CPR, and non-clinical checks.",
    icon: "kit",
  },
  {
    id: "supervised-community-volunteering",
    title: "Supervised Community Volunteering",
    description:
      "Meaningful, non-clinical service at AFF free medical camps.",
    icon: "community",
  },
];

// মিশন সামারি স্ট্রিপের ৪টি ব্যাজ
export const MISSION_BADGES: string[] = [
  "16-Week Course",
  "Classes 8–9",
  "100% Supervised & Sponsored",
  "Dhaka Community Impact",
];

// গভর্নেন্স ডিরেক্টরের টাইপ সংজ্ঞা
export interface GovernanceDirector {
  id: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

// প্রকল্প পরিচালনাকারী ডিরেক্টরদের তালিকা (প্লেসহোল্ডার পোর্ট্রেট, ব্যক্তিগত ফোন/ইমেইল মুক্ত)
export const GOVERNANCE_DIRECTORS: GovernanceDirector[] = [
  {
    id: "nusrat-rahman",
    name: "Dr. Nusrat Rahman,",
    credentials: "MBBS",
    role: "Project Director & Safeguarding Lead",
    bio: "Senior Consultant in Adolescent Medicine with 10+ years of safeguarding experience. Oversees ethical student boundaries, consent, and course safety.",
    badge: "Safeguarding Director",
    imageSrc: "/doctors/Gemini_Generated_Image_d5a3b5e1c45afb82 (1).png",
    imageAlt: "Placeholder portrait of Dr. Nusrat Rahman, MBBS",
    imageWidth: 2048,
    imageHeight: 1938,
  },
  {
    id: "nasreen-sultana",
    name: "Prof. Dr. Nasreen Sultana,",
    credentials: "FCPS, FRCOG",
    role: "Chairperson & Senior Clinical Advisor",
    bio: "AFF President & Senior Obstetrician/Gynaecologist. Directs physician curriculum review, medical ethics, and clinical oversight.",
    badge: "Governing Board Chair",
    imageSrc: "/doctors/Gemini_Generated_Image_45b205d5f87de021 (1).png",
    imageAlt: "Placeholder portrait of Prof. Dr. Nasreen Sultana, FCPS, FRCOG",
    imageWidth: 2048,
    imageHeight: 2048,
  },
  {
    id: "farhana-yasmin",
    name: "Dr. Farhana Yasmin,",
    credentials: "MBBS, MPH",
    role: "Executive Director & Curriculum Lead",
    bio: "Adolescent Health Specialist with MPH. Directs the 12-week online curriculum, training methodology, and doctor instructor network.",
    badge: "Director of Education",
    imageSrc: "/doctors/Gemini_Generated_Image_931d0d81bf56bbbe (1).png",
    imageAlt: "Placeholder portrait of Dr. Farhana Yasmin, MBBS, MPH",
    imageWidth: 2048,
    imageHeight: 2048,
  },
  {
    id: "samina-chowdhury",
    name: "Dr. Samina Chowdhury,",
    credentials: "MBBS",
    role: "Director of Fieldwork & Medical Camps",
    bio: "AFF Community Health Lead with 6+ years supervising free medical camps. Directs student volunteer shifts and supervisor allocations.",
    badge: "Field Operations",
    imageSrc: "/doctors/Gemini_Generated_Image_d5a3b5e1c45afb82 (1).png",
    imageAlt: "Placeholder portrait of Dr. Samina Chowdhury, MBBS",
    imageWidth: 2048,
    imageHeight: 1938,
  },
  {
    id: "mehnaz-karim",
    name: "Dr. Mehnaz Karim,",
    credentials: "MBBS, DGO",
    role: "Advisor, Youth Outreach & Parent Liaison",
    bio: "Guides parent orientation, school partnerships across Dhaka, and anonymous student Q&A quality assurance under AFF oversight.",
    badge: "Parent Liaison",
    imageSrc: "/doctors/Gemini_Generated_Image_931d0d81bf56bbbe (1).png",
    imageAlt: "Placeholder portrait of Dr. Mehnaz Karim, MBBS, DGO",
    imageWidth: 2048,
    imageHeight: 2048,
  },
];

// গভর্নেন্স কমিটমেন্ট ও সেফগার্ডস আইটেমের টাইপ সংজ্ঞা
export interface GovernanceCommitment {
  id: string;
  title: string;
  description: string;
  icon: "scale" | "shield" | "verified";
}

// গভর্নেন্স ও নীতিমালার ৩টি অঙ্গীকার
export const GOVERNANCE_COMMITMENTS: GovernanceCommitment[] = [
  {
    id: "ethical-boundary",
    title: "Ethical Boundary",
    description:
      "All training enforces 'educate and refer, never diagnose.' Students never practice clinical procedures or prescribe.",
    icon: "scale",
  },
  {
    id: "child-protection",
    title: "Child Protection",
    description:
      "Dual written parent-student consent, designated female focal person, no unconsented recordings.",
    icon: "shield",
  },
  {
    id: "aff-board-oversight",
    title: "AFF Board Oversight",
    description:
      "Annual audits, BMDC compliance, and student welfare review.",
    icon: "verified",
  },
];

// ছোট স্পার্কল আইকন
function SparkleIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-[#D89A58]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z" />
    </svg>
  );
}

// মিশন পিলারের লাইন আইকন রেন্ডারার
function MissionIcon({ name }: { name: MissionPillar["icon"] }) {
  const props = {
    className: "h-6 w-6 text-[#8B1E4F]",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "book") {
    return (
      <svg {...props}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
        <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
      </svg>
    );
  }
  if (name === "kit") {
    return (
      <svg {...props}>
        <rect x="3" y="7" width="18" height="13" rx="2.5" />
        <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
        <path d="M12 10.5v6M9 13.5h6" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M12 20s-6-3.7-6-8a3.6 3.6 0 0 1 6-2.6A3.6 3.6 0 0 1 18 12c0 4.3-6 8-6 8Z" />
      <path d="M4 13v2a7 7 0 0 0 5 6.7M20 13v2a7 7 0 0 1-5 6.7" />
    </svg>
  );
}

// গভর্নেন্স কমিটমেন্ট লাইন আইকন রেন্ডারার
function CommitmentIcon({ name }: { name: GovernanceCommitment["icon"] }) {
  const props = {
    className: "h-5 w-5 shrink-0 text-[#8B1E4F]",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "scale") {
    return (
      <svg {...props}>
        <path d="M12 3v18M5 7h14" />
        <path d="m7 7-3 6h6l-3-6ZM17 7l-3 6h6l-3-6Z" />
        <path d="M8 21h8" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...props}>
        <path d="M12 3 20 6.5v5.8c0 4.5-3.1 7.9-8 9.7-4.9-1.8-8-5.2-8-9.7V6.5L12 3Z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M12 3 19 6v5.2c0 4.5-3 7.8-7 9.8-4-2-7-5.3-7-9.8V6l7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  );
}

// ছোট শিল্ড আইকন (গভর্নেন্স আইব্রো পিলের জন্য)
function MiniShieldIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-[#8B1E4F]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3 19 6v5.2c0 4.5-3 7.8-7 9.8-4-2-7-5.3-7-9.8V6l7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  );
}

// ডান দিকের তীর ও ডাউনলোড আইকন
function ArrowRightIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h10" />
      <path d="M9.5 4.5 13 8l-3.5 3.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 19h14" />
    </svg>
  );
}

interface MissionAndGovernanceSectionProps {
  id?: string;
}

// HOPE-এর মিশন, সামাজিক প্রভাব এবং প্রজেক্ট গভর্নেন্স প্রধান সার্ভার কম্পোনেন্ট
export default function MissionAndGovernanceSection({
  id = "mission-governance",
}: MissionAndGovernanceSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full shrink-0 overflow-x-clip bg-[#FFF5F7]"
    >
      {/* উপরের অংশ: মিশন ও সামাজিক প্রভাব */}
      <div className="py-12 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <header className="mx-auto mb-8 max-w-3xl text-center md:mb-12">
            <MissionReveal delay={0}>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F0CFD9] bg-[#FCEEF3] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#5B2038] shadow-[0_2px_10px_rgba(139,30,79,0.06)]">
                <SparkleIcon />
                <span>OUR MISSION &amp; SOCIAL IMPACT</span>
                <SparkleIcon />
              </p>
            </MissionReveal>

            <MissionReveal delay={0.06}>
              <h2
                id={`${id}-heading`}
                className="font-serif text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#7A103C] sm:text-[36px] lg:text-[44px]"
              >
                Equipping adolescent girls with health literacy, confidence
                &amp; care.
              </h2>
            </MissionReveal>

            <MissionReveal delay={0.12}>
              <p className="mx-auto mt-3 max-w-[680px] text-[14px] leading-relaxed text-[#3F2832] sm:text-[15px] lg:text-[16px]">
                Educate and refer, never diagnose. HOPE by AFF is Dhaka&apos;s
                structured health education course for girls in Classes 8–9,
                safeguarding wellbeing and fostering future peer health leaders.
              </p>
            </MissionReveal>
          </header>

          {/* মিশন স্প্লিট: বাম পাশে উদ্দেশ্য ও ৩টি স্তম্ভ, ডান পাশে ক্লাসরুম ইলাস্ট্রেশন */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <MissionReveal direction="left" delay={0.06}>
                <h3 className="font-serif text-[22px] font-bold text-[#5A1231] sm:text-[24px]">
                  Our Purpose
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#3F2832] sm:text-[15px]">
                  To empower adolescent girls with basic biological science,
                  safe practical skills, and supervised community service,
                  enabling them to protect their own health and refer family or
                  friends to qualified medical professionals.
                </p>
              </MissionReveal>

              <ul className="mt-5 space-y-3">
                {MISSION_PILLARS.map((pillar, idx) => (
                  <li key={pillar.id}>
                    <MissionReveal direction="left" delay={0.1 + idx * 0.06}>
                      <div className="flex items-start gap-3.5 rounded-2xl border border-[#EAD0DA] bg-[#FCF4F7] p-4 shadow-[0_2px_12px_rgba(139,30,79,0.04)] transition-colors duration-200 hover:border-[#D7A3B8]">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBEAF0]">
                          <MissionIcon name={pillar.icon} />
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-[15px] font-bold leading-snug text-[#2B1B24]">
                            {pillar.title}
                          </h4>
                          <p className="mt-0.5 text-[13px] leading-relaxed text-[#4B3540] sm:text-sm">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </MissionReveal>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <MissionReveal direction="right" delay={0.12}>
                <div className="overflow-hidden rounded-2xl border border-[#ECCAD6] bg-[#FDEEF3] shadow-[0_12px_32px_rgba(139,30,79,0.10)]">
                  <Image
                    src="/about_and_governance_illustration.avif"
                    alt="Female physician teaching health literacy to adolescent schoolgirls in a bright Dhaka classroom"
                    width={2688}
                    height={1512}
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </MissionReveal>
            </div>
          </div>

          {/* কমপ্যাক্ট সামারি স্ট্রিপ */}
          <MissionReveal delay={0.14}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-[#EBD2DC] bg-[#FBF1F5] px-5 py-3.5 text-center text-[13px] font-semibold text-[#7A103C] sm:text-[14px] md:mt-10 md:justify-around">
              {MISSION_BADGES.map((badge, idx) => (
                <li key={badge} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-1.5 w-1.5 rounded-full bg-[#D89BB2] md:inline-block"
                    />
                  )}
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          </MissionReveal>
        </div>
      </div>

      {/* নিচের অংশ: প্রজেক্ট গভর্নেন্স ও ডিরেক্টর ক্যারোসেল */}
      <div className="border-t border-[#EED9E1] bg-[#F6EBF0]/75 py-12 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
            <MissionReveal delay={0}>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C8D4] bg-[#FFF5F8] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#5B2038]">
                <MiniShieldIcon />
                <span>PROJECT GOVERNANCE &amp; LEADERSHIP</span>
              </p>
            </MissionReveal>

            <MissionReveal delay={0.06}>
              <h3 className="font-serif text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#7A103C] sm:text-[32px] lg:text-[38px]">
                The Directors Guiding the Project
              </h3>
            </MissionReveal>

            <MissionReveal delay={0.12}>
              <p className="mx-auto mt-2.5 max-w-[600px] text-[14px] leading-relaxed text-[#3F2832] sm:text-[15px]">
                HOPE is strictly governed by medical professionals, public
                health experts, and safeguarding advocates at the Asian
                Fertility Foundation (AFF).
              </p>
            </MissionReveal>
          </div>

          {/* ডিরেক্টর ক্যারোসেল */}
          <MissionReveal delay={0.1}>
            <DirectorsCarousel directors={GOVERNANCE_DIRECTORS} />
          </MissionReveal>

          {/* গভর্নেন্স কমিটমেন্ট ও সেফগার্ডস স্ট্রিপ */}
          <MissionReveal delay={0.14}>
            <div className="mt-8 rounded-2xl border border-[#E6CFD8] bg-[#FCF4F7] p-5 shadow-[0_6px_22px_rgba(139,30,79,0.05)] md:mt-10 md:p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.06em] text-[#7A103C]">
                GOVERNANCE COMMITMENTS &amp; SAFEGUARDS
              </p>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
                {GOVERNANCE_COMMITMENTS.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FBEAF0]">
                      <CommitmentIcon name={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-[14px] font-bold text-[#2B1B24] sm:text-[15px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#4B3540]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* নীতিমালা লিঙ্কসমূহ */}
              <div className="mt-6 flex flex-col gap-3 border-t border-[#EED9E1] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/policy"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#7A103C] transition-colors hover:text-[#580B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 rounded-lg"
                >
                  <span>Read Our Complete Governance Policy</span>
                  <ArrowRightIcon />
                </Link>

                <Link
                  href="/policy#governance"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-[#7A103C] transition-colors hover:text-[#580B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 rounded-lg"
                >
                  <span>Download Governance Framework (PDF)</span>
                  <DownloadIcon />
                </Link>
              </div>
            </div>
          </MissionReveal>
        </div>
      </div>
    </section>
  );
}
