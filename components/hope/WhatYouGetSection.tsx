import React from "react";
import Image from "next/image";
import Link from "next/link";
import StaggerItem from "@/components/StaggerItem";

// প্রতিটি বেনিফিট আইটেমের আইকন শনাক্তকারী টাইপ
export type BenefitIconName =
  | "theory"
  | "practicals"
  | "camp"
  | "certificate"
  | "consultation"
  | "kit"
  | "network"
  | "resilience";

// প্রতিটি বেনিফিট কার্ডের ডেটা স্ট্রাকচার
export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: BenefitIconName;
}

// HOPE-এর ৮টি মূল স্টুডেন্ট বেনিফিটের এক্সপোর্টকৃত তালিকা (ব্যক্তিগত ফোন/ইমেইল মুক্ত)
export const BENEFITS_ITEMS: BenefitItem[] = [
  {
    id: "online-theory-classes",
    title: "12 Weekly Online Theory Classes",
    description:
      "Direct live learning with female doctors covering puberty, nutrition, menstrual health, digital wellness, and emergency first aid. (45-min sessions, anonymous Q&A).",
    badge: "Live Doctor Instruction",
    icon: "theory",
  },
  {
    id: "offline-clinical-practicals",
    title: "4 Offline Clinical Practicals",
    description:
      "Doctor-supervised training in groups of 5. Master first aid, CPR manikin response, digital blood pressure measurement, and glucose screening awareness.",
    badge: "Small-Group Skills",
    icon: "practicals",
  },
  {
    id: "medical-camp-volunteering",
    title: "Medical Camp Volunteering",
    description:
      "Compulsory volunteer shift at an AFF free medical camp under named AFF supervisors. Practice non-clinical patient guidance, registration, and health outreach.",
    badge: "Real-World Practice",
    icon: "camp",
  },
  {
    id: "health-ambassador-certificate",
    title: "Health Ambassador Certificate",
    description:
      "An official completion credential recognized by the Asian Fertility Foundation (AFF), establishing your role as a trusted peer health educator and leader.",
    badge: "AFF-Verified Credential",
    icon: "certificate",
  },
  {
    id: "free-gynaecologist-consultations",
    title: "Free Gynaecologist Consultations",
    description:
      "Complimentary clinical consultation during the course, PLUS free lifetime gynaecologist consultations for certified Health Ambassadors (AFF supported, with guardian).",
    badge: "Lifetime Healthcare Benefit",
    icon: "consultation",
  },
  {
    id: "complete-physical-training-kit",
    title: "Complete Physical Training Kit",
    description:
      "Receive the official HOPE Health Ambassador Handbook, health tracking cycle journal, first-aid supplies, and learning materials delivered to your door.",
    badge: "All Materials Included",
    icon: "kit",
  },
  {
    id: "ambassador-network-mentorship",
    title: "Ambassador Network & Mentorship",
    description:
      "Lifetime access to the AFF Health Ambassador Network, annual summits, advanced peer leadership workshops, and school health club opportunities.",
    badge: "Lifelong Community",
    icon: "network",
  },
  {
    id: "emergency-personal-resilience",
    title: "Emergency & Personal Resilience",
    description:
      "Actionable emergency 'Check, Call, Care' skills, 999/109/1098 helpline confidence, mental health coping mechanisms, and digital safety habits.",
    badge: "Life Skills for Future",
    icon: "resilience",
  },
];

// কোর্স সমাপ্তির ৪টি আবশ্যিক শর্তাবলি
export const COMPLETION_REQUIREMENTS: string[] = [
  "Attend 10/12 classes",
  "All 4 practicals",
  "1 camp shift",
  "Score 60%+ on quiz",
];

// আইব্রো পিলের পাশে ব্যবহৃত ছোট স্পার্কল আইকন
function SparkleIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-[#D89A58]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z" />
      <path
        d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z"
        opacity="0.7"
      />
    </svg>
  );
}

// প্রতিটি বেনিফিট কার্ডের জন্য পরিচ্ছন্ন লাইন আইকন রেন্ডারার
function BenefitIcon({ name }: { name: BenefitIconName }) {
  const commonProps = {
    className: "h-8 w-8 text-[#8B1E4F]",
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "theory":
      return (
        <svg {...commonProps}>
          <path d="M5 24c3-1.4 6.5-1.4 9.5 0V11C11.5 9.6 8 9.6 5 11v13Z" />
          <path d="M24 10v5a4 4 0 0 1-8 0v-5" />
          <path d="M16 10h1.5M22.5 10H24" />
          <circle cx="25" cy="19" r="2.2" />
          <path d="M20 19v2.2a2.8 2.8 0 0 0 5 1.8" />
        </svg>
      );
    case "practicals":
      return (
        <svg {...commonProps}>
          <rect x="8" y="9" width="16" height="12" rx="2.5" />
          <path d="M13 9V7a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 19 7v2" />
          <path d="M16 12.2v5.6M13.2 15h5.6" />
          <path d="M5 22c2 1.2 4.2 3 6.5 3h9c2.3 0 4.5-1.8 6.5-3" />
        </svg>
      );
    case "camp":
      return (
        <svg {...commonProps}>
          <path d="M4 17 16 7l12 10" />
          <path d="M6 17v9h20v-9" />
          <path d="M16 7V4h3.5" />
          <circle cx="11.5" cy="21" r="1.4" />
          <circle cx="16" cy="20.5" r="1.6" />
          <circle cx="20.5" cy="21" r="1.4" />
          <path d="M9.5 26c0-1.4.9-2.4 2-2.4s2 1 2 2.4M14 26c0-1.5.9-2.6 2-2.6s2 1.1 2 2.6M18.5 26c0-1.4.9-2.4 2-2.4s2 1 2 2.4" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="13" r="7.5" />
          <path d="m12.8 13.2 2.2 2.2 4.2-4.4" />
          <path d="m12 20-2 7 6-2.5L22 27l-2-7" />
        </svg>
      );
    case "consultation":
      return (
        <svg {...commonProps}>
          <path d="M16 17.5s-5.5-3.4-5.5-7a3.2 3.2 0 0 1 5.5-2.2 3.2 3.2 0 0 1 5.5 2.2c0 3.6-5.5 7-5.5 7Z" />
          <path d="M5 17c1.6 3.5 4.2 6.8 8.2 8.2" />
          <path d="M27 17c-1.6 3.5-4.2 6.8-8.2 8.2" />
          <path d="M6.5 14.5 9.5 19M25.5 14.5 22.5 19" />
        </svg>
      );
    case "kit":
      return (
        <svg {...commonProps}>
          <path d="m16 5 10 5.2v11.6L16 27 6 21.8V10.2L16 5Z" />
          <path d="M6 10.2 16 15.5l10-5.3M16 15.5V27" />
          <path d="m11 7.6 10 5.2" />
        </svg>
      );
    case "network":
      return (
        <svg {...commonProps}>
          <path d="m16 6 9 4-9 4-9-4 9-4Z" />
          <path d="M10.5 12v3.5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V12" />
          <circle cx="9.5" cy="23.5" r="2.2" />
          <circle cx="16" cy="24.5" r="2.2" />
          <circle cx="22.5" cy="23.5" r="2.2" />
          <path d="M11.6 24h2.3M18.1 24h2.3M16 18v4.2" />
        </svg>
      );
    case "resilience":
      return (
        <svg {...commonProps}>
          <path d="M16 5 25 8.8v7.1c0 5.2-3.6 9.3-9 11.1-5.4-1.8-9-5.9-9-11.1V8.8L16 5Z" />
          <text
            x="16"
            y="18.2"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="700"
            fill="currentColor"
            stroke="none"
          >
            999
          </text>
        </svg>
      );
  }
}

// বটম বারের ক্লিপবোর্ড আইকন
function ClipboardIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-[#8B1E4F]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
      <path d="M9 10h6M9 14h6M9 18h4" />
    </svg>
  );
}

// বাটনে ব্যবহৃত ডান দিকের তীর চিহ্ন আইকন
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

// "What You Get Upon Enrolling in HOPE" প্রধান সার্ভার কম্পোনেন্ট
export default function WhatYouGetSection() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="relative z-10 w-full shrink-0 overflow-x-clip bg-[#FFF5F7] pt-12 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* সেকশন হেডার: আইব্রো, শিরোনাম ও সাবটাইটেল (অন্য সেকশনের মতো স্টেজ অ্যানিমেশন সহ) */}
        <header className="mx-auto mb-8 max-w-3xl text-center md:mb-10 lg:mb-12">
          <StaggerItem order={0} preset="fadeDown">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F0CFD9] bg-[#FCEEF3] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#5B2038] shadow-[0_2px_10px_rgba(139,30,79,0.06)]">
              <SparkleIcon />
              <span>STUDENT BENEFITS &amp; ENROLMENT REWARDS</span>
              <SparkleIcon />
            </p>
          </StaggerItem>

          <StaggerItem order={1} preset="fadeUp">
            <h2
              id="benefits-heading"
              className="font-serif text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#7A103C] sm:text-[34px] lg:text-[42px]"
            >
              What You Get Upon Enrolling in HOPE
            </h2>
          </StaggerItem>

          <StaggerItem order={2} preset="fadeUp">
            <p className="mx-auto mt-3 max-w-[680px] text-[14px] leading-relaxed text-[#3F2832] sm:text-[15px] lg:text-[16px]">
              More than a health course—an empowering 16-week journey equipped
              with practical skills, real-world community service, and lifelong
              healthcare benefits.
            </p>
          </StaggerItem>
        </header>

        {/* প্রধান বেন্টো গ্রিড: মোবাইল (১ কলাম) → ট্যাবলেট (২ কলাম + হরাইজন্টাল প্যানেল) → ডেস্কটপ (১২ কলাম ৮+৪) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch lg:gap-5">
          {/* ডান পাশের এডিটোরিয়াল ফিচার প্যানেল (মোবাইল ও ট্যাবলেটে উপরে দেখাবে) */}
          <StaggerItem
            order={2}
            exitOrder={1}
            preset="fadeRight"
            className="order-first md:col-span-2 lg:order-last lg:col-span-4 lg:flex"
          >
            <aside
              aria-label="Programme social impact highlight"
              className="relative grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#ECCAD6] bg-[#FDEEF3] shadow-[0_6px_22px_rgba(139,30,79,0.08)] md:grid-cols-[1.15fr_1fr] md:items-center lg:flex lg:flex-col"
            >
              {/* ব্যবহারকারী-প্রদত্ত ইলাস্ট্রেশন (একক DOM এলিমেন্ট, ব্রেকপয়েন্টে ডুপ্লিকেট নয়) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[4/3] lg:h-full lg:min-h-[420px] lg:flex-1 lg:aspect-auto">
                <Image
                  src="/benefits.avif"
                  alt="Smiling female student holding a handbook and certificate beside a female doctor carrying a first-aid kit"
                  width={1728}
                  height={2304}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 58vw, 33vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* 100% SOCIAL IMPACT কলআউট কার্ড */}
              <div className="p-3.5 md:p-6 lg:absolute lg:inset-x-3 lg:bottom-3 lg:p-0">
                <div className="rounded-xl border border-[#F0D5E0] bg-white/95 p-3.5 shadow-[0_4px_16px_rgba(139,30,79,0.08)] backdrop-blur-sm md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:border lg:border-[#F0D5E0] lg:bg-white/95 lg:p-4 lg:shadow-[0_4px_16px_rgba(139,30,79,0.08)]">
                  <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#7A103C] sm:text-[13px]">
                    100% SOCIAL IMPACT
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-[#3F2832] sm:text-sm">
                    All resources, training, and kits fully covered.
                  </p>
                </div>
              </div>
            </aside>
          </StaggerItem>

          {/* বাম পাশের ৮টি বেনিফিট কার্ড (ডেস্কটপে lg:col-span-8 এর ভেতরে ২ কলাম গ্রিড) */}
          <ul className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-8 lg:gap-4">
            {BENEFITS_ITEMS.map((item, idx) => (
              <li key={item.id} className="flex">
                <StaggerItem
                  order={1 + Math.floor(idx / 2)}
                  exitOrder={Math.floor(idx / 2)}
                  preset="fadeScale"
                  className="flex w-full"
                >
                  <article className="flex w-full flex-col rounded-2xl border border-[#ECCAD6] bg-[#FFFCFD] p-4 shadow-[0_4px_18px_rgba(139,30,79,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A0B6] hover:shadow-[0_8px_24px_rgba(139,30,79,0.10)] sm:p-5">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3F7]">
                      <BenefitIcon name={item.icon} />
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-[#2B1B24] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#4B3540] sm:text-sm">
                      {item.description}
                    </p>

                    <span className="mt-auto inline-flex self-start items-center rounded-full border border-[#F0CEDC] bg-[#FBEAF0] px-3 py-1 text-xs font-medium text-[#7A1841]">
                      {item.badge}
                    </span>
                  </article>
                </StaggerItem>
              </li>
            ))}
          </ul>
        </div>

        {/* নিচের সামারি বার: সমাপ্তির শর্তাবলি এবং প্রধান ও সেকেন্ডারি CTA বাটন */}
        <StaggerItem order={5} exitOrder={0} preset="fadeUp">
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#ECCAD6] bg-[#FFF0F5] p-4 shadow-[0_4px_16px_rgba(139,30,79,0.05)] md:mt-7 md:px-6 md:py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:gap-3">
              <div className="flex items-center gap-2 text-[13px] font-bold text-[#2B1B24] sm:text-sm">
                <ClipboardIcon />
                <span>Requirements for Completion:</span>
              </div>

              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#3F2832] sm:text-sm">
                {COMPLETION_REQUIREMENTS.map((req, index) => (
                  <li key={req} className="inline-flex items-center gap-2.5">
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#D89BB2]"
                      />
                    )}
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
              <Link
                href="/enroll"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8B1E4F] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(139,30,79,0.24)] transition-colors duration-200 hover:bg-[#731640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2"
              >
                <span>Enroll Your Daughter Now</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="/curriculum"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#DCBAC8] bg-[#FFF8FA] px-5 text-sm font-semibold text-[#7A103C] transition-colors duration-200 hover:border-[#8B1E4F]/60 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2"
              >
                <span>View Programme Details</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </StaggerItem>
      </div>
    </section>
  );
}
