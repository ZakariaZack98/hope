import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import CurriculumReveal from "@/components/curriculum/CurriculumReveal";
import {
  HERO_PILLS,
  STRUCTURE_ITEMS,
  TIMELINE_SEGMENTS,
  CLASSES,
  PRACTICALS,
  CAMP_POINTS,
  CERTIFICATION_REQUIREMENTS,
  SAFEGUARDING_SUMMARY,
  PUBLIC_HELPLINES,
} from "@/components/curriculum/curriculumData";

export const metadata: Metadata = {
  title: "Full Curriculum | HOPE — AFF Health Ambassador Programme",
  description:
    "Educate and refer, never diagnose. Explore all 12 online classes, 4 doctor-supervised offline practicals, camp volunteering rules, certification standards, and safeguarding for HOPE by AFF.",
};

function renderIcon(iconName: string) {
  const cls = "w-5 h-5 text-[#8B1E4F] shrink-0";
  switch (iconName) {
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "laptop":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M2 21h20M6 17h12" />
        </svg>
      );
    case "kit":
    case "clipboard-plus":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" />
          <path d="M12 11v6M9 14h6" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "stethoscope":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M4.8 2.3A.3.3 0 0 1 5 2h14a.3.3 0 0 1 .2.3v3.4a7 7 0 0 1-14 0V2.3zM12 12v3a5 5 0 0 0 5 5h2a2 2 0 0 0 2-2v-1" />
          <circle cx="19" cy="17" r="2" />
        </svg>
      );
    case "hospital":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M3 21h18M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14M9 9h6M12 6v6" />
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      );
    case "apple":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12A6 6 0 0 0 16 4c-1.5 0-3 1-4 1s-2.5-1-4-1a6 6 0 0 0-6 6c0 4 3 12 6 12 1.25 0 2.5-1.06 4-1.06zM12 2v3" />
        </svg>
      );
    case "activity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "shield-plus":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case "heart-pulse":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.566z" />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    case "smartphone":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "alert":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      );
    case "graduation":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "droplet":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export default function CurriculumPage() {
  return (
    <main className="relative z-0 min-h-screen overflow-x-clip bg-[#FFF5F7] text-[#2B1B24]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6">
        
        {/* Hero Header */}
        <CurriculumReveal immediate>
          <header className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]">
            <Pill variant="badge" size="md" className="mb-4">
              AFF HEALTH AMBASSADOR PROGRAMME
            </Pill>
            <h1 className="font-serif text-[36px] sm:text-[44px] md:text-[50px] lg:text-[56px] font-bold leading-[1.06] tracking-[-0.02em] text-[#6D1036]">
              Full Curriculum
            </h1>
            <p className="mt-3.5 max-w-[54ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]">
              Educate and refer, never diagnose. 16-week structured health education for adolescent girls (Classes 8–9), developed by the Asian Fertility Foundation (AFF), Dhaka.
            </p>

            <ul className="mt-4 flex flex-wrap gap-2 sm:gap-2.5" aria-label="Program Highlights">
              {HERO_PILLS.map((pillText) => (
                <li
                  key={pillText}
                  className="inline-flex items-center rounded-full border border-[#F0D5DF] bg-[#FCEEF3] px-3.5 py-1.5 text-[13px] font-semibold text-[#5B1733]"
                >
                  {pillText}
                </li>
              ))}
            </ul>

            <blockquote className="mt-5 max-w-[56ch] rounded-xl border border-[#F2DFE6] bg-[#FCF0F4] px-4 py-3.5 text-[14px] leading-[1.55] italic text-[#3F2A33]">
              &ldquo;Educate and refer, never diagnose. A rigorous, doctor-led foundation empowering adolescent girls with health literacy, clinical safety boundaries, and community health ambassador skills.&rdquo;
            </blockquote>
          </header>
        </CurriculumReveal>

        {/* Section 1: Program Structure at a Glance */}
        <CurriculumReveal delay={0.05}>
          <section
            id="structure"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              Program Structure at a Glance
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Key architectural pillars governing the 16-week educational journey.
            </p>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {STRUCTURE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-[#EFE0E6] bg-[#FFFBFC] p-3.5"
                >
                  <div className="mt-0.5 shrink-0 rounded-lg bg-[#FCE8EF] p-2">
                    {renderIcon(item.icon)}
                  </div>
                  <div>
                    <dt className="text-[13.5px] font-bold text-[#2B1B24]">{item.label}</dt>
                    <dd className="mt-0.5 text-[13px] text-[#5C4A52] leading-[1.4]">{item.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>
        </CurriculumReveal>

        {/* Section 2: How Each 45-Minute Online Class Runs */}
        <CurriculumReveal delay={0.1}>
          <section
            id="class-format"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              How Each 45-Minute Online Class Runs
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Precise time-blocked breakdown for every weekly online interactive session (total 45 min).
            </p>

            {/* Proportional visual bar */}
            <div
              className="mt-4 flex w-full h-4 md:h-10 rounded-xl overflow-hidden bg-[#F9EDF1]"
              aria-hidden="true"
            >
              {TIMELINE_SEGMENTS.map((seg) => (
                <div
                  key={seg.id}
                  style={{ flexGrow: seg.minutes }}
                  className={`relative flex items-center justify-center px-1 font-bold transition-all ${seg.barClass}`}
                  title={`${seg.title}: ${seg.minutesLabel} (${seg.percentLabel})`}
                >
                  <span className="hidden md:inline text-[13px] font-bold truncate">
                    {seg.minutesLabel} · {seg.title} ({seg.percentLabel})
                  </span>
                </div>
              ))}
            </div>

            {/* Legend Grid */}
            <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-5 md:gap-2.5 lg:gap-3">
              {TIMELINE_SEGMENTS.map((seg) => (
                <div
                  key={seg.id}
                  className="flex flex-col rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${seg.dotClass}`} />
                      <dt className="text-[13.5px] font-bold text-[#2B1B24]">
                        {seg.minutesLabel} · {seg.title}
                      </dt>
                    </div>
                    <span className="text-[12px] font-semibold text-[#8B1E4F] bg-[#FCE8EF] px-2 py-0.5 rounded-md">
                      {seg.percentLabel}
                    </span>
                  </div>
                  <dd className="mt-2 text-[13px] text-[#5C4A52] leading-[1.4]">
                    {seg.description}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </CurriculumReveal>

        {/* Section 3: 12 Online Theory Classes */}
        <CurriculumReveal delay={0.15}>
          <section
            id="online-classes"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              12 Online Theory Classes
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Structured weekly modules pairing physician lectures with guided student activities.
            </p>

            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4 xl:gap-4 items-stretch">
              {CLASSES.map((clsItem) => (
                <li key={clsItem.number} className="flex">
                  <article className="flex flex-col h-full w-full min-h-[148px] rounded-[14px] border border-[#F0DCE4] bg-[#FFFBFC] p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#8B1E4F] text-white text-[12px] font-bold">
                        {clsItem.number}
                      </span>
                      <div className="rounded-lg bg-[#FCE8EF] p-1.5">
                        {renderIcon(clsItem.icon)}
                      </div>
                    </div>
                    <h3 className="mt-2.5 text-[14.5px] font-bold text-[#2B1B24] leading-snug">
                      {clsItem.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#5C4A52] leading-[1.4]">
                      {clsItem.content}
                    </p>
                    <div className="mt-auto pt-3 border-t border-[#F2E3E8]">
                      <span className="text-[12px] font-semibold text-[#8B1E4F] block">
                        Activity: {clsItem.activity}
                      </span>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        </CurriculumReveal>

        {/* Section 4: 4 Offline Practical Trainings */}
        <CurriculumReveal delay={0.2}>
          <section
            id="practical-trainings"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              4 Offline Practical Trainings
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Doctor-supervised hands-on sessions in groups of 15 (sub-groups of 5) ensuring strict clinical safety boundaries.
            </p>

            <ol className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 lg:gap-5 items-stretch">
              {PRACTICALS.map((prac) => (
                <li key={prac.number} className="flex">
                  <article className="flex flex-col h-full w-full min-h-[176px] rounded-[16px] border border-[#F0DCE4] bg-[#FFFBFC] p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#8B1E4F] text-white text-[12px] font-bold">
                        {prac.number}
                      </span>
                      <div className="rounded-lg bg-[#FCE8EF] p-2">
                        {renderIcon(prac.icon)}
                      </div>
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-[#6D1036] leading-snug">
                      {prac.title}
                    </h3>
                    <div className="mt-2 space-y-2 text-[13.5px] text-[#4E3D45] leading-[1.5]">
                      <p>
                        <strong className="font-semibold text-[#2B1B24]">Skills:</strong> {prac.skills}
                      </p>
                      <p className="rounded-lg bg-[#FDF1F5] p-3 border border-[#EBC7D6] text-[13px]">
                        <strong className="font-semibold text-[#8B1E4F]">{prac.boundaryOrAssessmentLabel}</strong> {prac.boundaryOrAssessment}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        </CurriculumReveal>

        {/* Section 5: Camp Volunteering & Certification Support Pair */}
        <CurriculumReveal delay={0.25}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6 items-stretch">
            {/* Left Card: Compulsory Medical Camp Volunteering */}
            <section
              id="camp-volunteering"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)] flex flex-col h-full"
            >
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                Compulsory Medical Camp Volunteering
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5C4A52]">
                After completing all 4 practicals, Ambassadors volunteer at least once under a named AFF supervisor with written parent/guardian consent.
              </p>

              <ul className="mt-4 space-y-3 flex-1">
                {CAMP_POINTS.map((pt) => (
                  <li key={pt.label} className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5">
                    <span className="text-[13.5px] font-bold text-[#6D1036] block">{pt.label}</span>
                    <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{pt.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Right Card: Certification & Support */}
            <section
              id="certification"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)] flex flex-col h-full"
            >
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                Certification & Support
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5C4A52]">
                Completion thresholds and ongoing gynecologist support for Health Ambassadors.
              </p>

              <dl className="mt-4 space-y-2.5">
                {CERTIFICATION_REQUIREMENTS.map((req) => (
                  <div key={req.label} className="flex items-center justify-between rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3">
                    <dt className="text-[13.5px] font-bold text-[#2B1B24]">{req.label}</dt>
                    <dd className="text-[13px] font-semibold text-[#8B1E4F] text-right">{req.standard}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 space-y-2.5 text-[13px] text-[#4E3D45] leading-[1.5]">
                <p className="rounded-xl bg-[#FDF1F5] p-3 border border-[#EBC7D6]">
                  <strong className="font-semibold text-[#8B1E4F]">Note:</strong> Missed requirements can be completed with a later batch. Certificate represents completion recognition — not a medical or first-aid licence.
                </p>
                <p className="rounded-xl bg-[#FFFBFC] p-3 border border-[#EFE0E6]">
                  <strong className="font-semibold text-[#2B1B24]">Support:</strong> Free gynaecologist consultation during the course + free lifetime consultation for certified Ambassadors (subject to AFF confirmation of booking format, visit limits, test/medicine exclusions, and service continuity; guardian consent and optional guardian/female attendant for minors under 18).
                </p>
              </div>
            </section>
          </div>
        </CurriculumReveal>

        {/* Bottom Safeguarding & CTA Bar */}
        <CurriculumReveal delay={0.3}>
          <section
            id="helplines"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] p-5 sm:p-6 lg:p-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)]"
          >
            <div className="space-y-3 max-w-xl">
              <h2 className="font-serif text-[20px] font-bold text-[#6D1036]">
                Safeguarding & Emergency Helplines
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-[#4E3D45]">
                {SAFEGUARDING_SUMMARY.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#8B1E4F] font-bold mt-0.5">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>

              {/* Helplines */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                {PUBLIC_HELPLINES.map((hp) => (
                  <a
                    key={hp.number}
                    href={`tel:${hp.number}`}
                    className="inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-white px-4 py-2 text-[13.5px] font-bold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors shadow-sm"
                  >
                    <span>{hp.label}:</span>
                    <span className="underline">{hp.number}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3 lg:shrink-0">
              <Button
                href="/#fees-and-seats"
                variant="primary"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2"
              >
                Enroll Now →
              </Button>
              <Button
                type="button"
                disabled
                variant="outline-burgundy"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center opacity-70 cursor-not-allowed"
                title="Syllabus PDF will be enabled prior to cohort launch"
              >
                Download Syllabus (PDF)
              </Button>
            </div>
          </section>
        </CurriculumReveal>

      </div>
    </main>
  );
}
