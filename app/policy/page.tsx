import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import PolicyReveal from "@/components/policy/PolicyReveal";
import {
  POLICY_SECTIONS,
  HELPLINES,
  CAMP_RULES,
} from "@/components/policy/policyData";

export const metadata: Metadata = {
  title: "Policy, Safeguarding & Governance | HOPE — AFF Health Ambassador Programme",
  description:
    "Official HOPE by AFF policy framework covering dual consent, non-clinical role boundaries, child safeguarding, practical & camp safety rules, privacy, and pre-launch governance.",
};

function renderPillarIcon(iconName: string) {
  const cls = "w-5 h-5 text-[#8B1E4F] shrink-0";
  switch (iconName) {
    case "video-off":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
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
    case "shield-heart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 11.5a2.5 2.5 0 0 0-5 0c0 2 2.5 4 5 5.5 2.5-1.5 5-3.5 5-5.5a2.5 2.5 0 0 0-5 0z" />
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

export default function PolicyPage() {
  return (
    <main className="relative z-0 min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_0%,#FBE4EE_0%,#FDF3F7_38%,#FFF9FB_100%)] text-[#2B1B24]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6">
        
        {/* Hero Section */}
        <PolicyReveal immediate>
          <header className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-6 sm:p-8 lg:p-10 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
            <div className="grid grid-cols-1 gap-7 md:gap-8 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 xl:gap-12 pt-4 pb-2">
              
              {/* Left Column: Text & Badges */}
              <div className="space-y-4">
                <Pill variant="badge" size="md">
                  OFFICIAL PROGRAMME POLICY & GOVERNANCE
                </Pill>
                <h1 className="font-serif text-[34px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] font-bold leading-[1.08] lg:leading-[1.06] tracking-[-0.02em] text-[#6D1036]">
                  Protecting every girl, guiding every step.
                </h1>
                <p className="max-w-[52ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]">
                  HOPE by AFF Policy, Safeguarding &amp; Governance Framework. Prepared by the Asian Fertility Foundation (AFF), Dhaka. Core rule: <strong className="font-semibold text-[#6D1036]">Educate and refer, never diagnose.</strong>
                </p>

                <ul className="flex flex-wrap gap-2 pt-1" aria-label="Policy Highlights">
                  {POLICY_SECTIONS.heroBadges.map((badgeText) => (
                    <li
                      key={badgeText}
                      className="inline-flex items-center rounded-full border border-[#F0D5DF] bg-[#FCEEF3] px-3.5 py-1.5 text-[13px] font-semibold text-[#5B1733]"
                    >
                      {badgeText}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Hero Illustration */}
              <div className="flex justify-center lg:justify-end">
                <figure className="relative z-10 overflow-hidden rounded-[22px] border-2 border-white bg-[#FCEEF3] shadow-[0_18px_46px_-14px_rgba(142,18,69,0.18)] max-w-lg w-full">
                  <Image
                    src="/policy-heading-illustration.avif"
                    alt="Mother, schoolgirl in uniform, and female doctor reviewing and signing the HOPE Enrolment and Consent form at an AFF desk"
                    width={1344}
                    height={756}
                    sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) min(720px, calc(100vw - 48px)), min(580px, 46vw)"
                    priority
                    className="block w-full h-auto aspect-[16/9] object-cover object-top"
                  />
                </figure>
              </div>

            </div>
          </header>
        </PolicyReveal>

        {/* Row A: Cards 1 & 2 */}
        <PolicyReveal delay={0.05}>
          <div className="grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2 items-stretch">
            
            {/* Card 1: Enrolment, Consent & Eligibility */}
            <section
              id="enrolment-consent"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)] flex flex-col h-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
                <div className="flex justify-center sm:justify-start">
                  <div className="relative shrink-0 overflow-hidden rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-2">
                    <Image
                      src="/policy-illustration-2.avif"
                      alt="Mother and daughter signing the HOPE consent form together"
                      width={393}
                      height={381}
                      sizes="(max-width: 639px) 144px, 160px"
                      className="w-[144px] sm:w-[160px] h-auto object-contain"
                    />
                  </div>
                </div>
                <div className="space-y-2 flex-1">
                  <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                    1. Enrolment, Consent &amp; Eligibility
                  </h2>
                  <p className="text-[13.5px] text-[#5C4A52] leading-[1.45]">
                    Rigorous family consent and transparent eligibility standards for all participants.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3.5 flex-1">
                {POLICY_SECTIONS.enrolmentTopPoints.map((pt, idx) => (
                  <div key={idx} className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5">
                    <strong className="text-[13.5px] font-bold text-[#6D1036] block">{pt.label}</strong>
                    <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{pt.text}</span>
                  </div>
                ))}
                {POLICY_SECTIONS.enrolmentBottomPoints.map((pt, idx) => (
                  <div key={idx} className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5">
                    <strong className="text-[13.5px] font-bold text-[#6D1036] block">{pt.label}</strong>
                    <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{pt.text}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 2: Role Scope & Certificate Boundaries */}
            <section
              id="medical-ethics"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)] flex flex-col h-full"
            >
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                2. Role Scope &amp; Certificate Boundaries
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5C4A52] leading-[1.45]">
                Strict adherence to non-clinical health education and recognition standards.
              </p>

              {/* Certificate Seal Box */}
              <div className="mt-4 rounded-xl border border-[#F0DCE4] bg-[#FCF4F7] px-4 py-3.5 flex items-center gap-3.5">
                <div className="shrink-0 rounded-lg bg-[#8B1E4F] p-2 text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className="w-5 h-5">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[13.5px] font-bold text-[#6D1036]">Completion Recognition Only</h3>
                  <p className="text-[12.5px] text-[#5C4A52]">Not a medical, clinical, or first-aid professional licence.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3 flex-1">
                {POLICY_SECTIONS.roleScopePoints.map((pt, idx) => (
                  <div key={idx} className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5">
                    <strong className="text-[13.5px] font-bold text-[#2B1B24] block">{pt.label}</strong>
                    <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{pt.text}</span>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </PolicyReveal>

        {/* Card 3: Child Safeguarding & Online Conduct */}
        <PolicyReveal delay={0.1}>
          <section
            id="child-safeguarding"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              3. Child Safeguarding &amp; Online Conduct
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Comprehensive safety pillars ensuring protected learning environments both online and offline.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {POLICY_SECTIONS.safeguardingPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-4"
                >
                  <div className="rounded-lg bg-[#FCE8EF] p-2.5 w-fit mb-3">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <h3 className="text-[14px] font-bold text-[#2B1B24]">{pillar.title}</h3>
                  <p className="mt-1.5 text-[13px] text-[#5C4A52] leading-[1.45] flex-1">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Helpline Banner */}
            <div className="mt-6 rounded-xl border border-[#EBC7D6] bg-[#FFF0F4] px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-[#5B1430]">
                    National Emergency &amp; Support Helplines (Verify before each batch)
                  </h3>
                  <p className="text-[13px] font-medium text-[#6B4A57]">
                    Immediate assistance channels available to all participants and families across Bangladesh.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {HELPLINES.map((hp) => (
                    <a
                      key={hp.number}
                      href={`tel:${hp.number}`}
                      className="inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-white px-4 py-2 text-sm sm:text-[15px] font-bold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors shadow-sm"
                    >
                      <span>{hp.label}:</span>
                      <span className="underline">{hp.number}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </PolicyReveal>

        {/* Card 4: Practical Training & Medical Camp Safety Rules */}
        <PolicyReveal delay={0.15}>
          <section
            id="safety-rules"
            className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]"
          >
            <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[#6D1036]">
              4. Practical Training &amp; Medical Camp Safety Rules
            </h2>
            <p className="mt-1 text-[14px] text-[#5C4A52]">
              Strict clinical oversight for offline practicals and clearly defined volunteer scopes for medical camps.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 md:gap-7 lg:grid-cols-2 lg:gap-8 items-stretch">
              
              {/* Left Column: Doctor-Supervised Practicals */}
              <div className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-5 flex flex-col h-full">
                <h3 className="text-[16px] font-bold text-[#6D1036]">Doctor-Supervised Offline Practicals</h3>
                <p className="mt-1 text-[13px] text-[#5C4A52]">Conducted in groups of 15 (sub-groups of 5) under physician supervision.</p>

                <ul className="mt-4 space-y-3 flex-1">
                  {POLICY_SECTIONS.practicalRules.map((rule, idx) => (
                    <li key={idx} className="rounded-lg border border-[#EFE0E6] bg-white p-3">
                      <strong className="text-[13.5px] font-bold text-[#2B1B24] block">{rule.title}</strong>
                      <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{rule.rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Medical Camp Volunteering Boundary */}
              <div className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-5 flex flex-col h-full">
                <h3 className="text-[16px] font-bold text-[#6D1036]">Medical Camp Volunteering Boundary</h3>
                <p className="mt-1 text-[13px] text-[#5C4A52]">Compulsory shift volunteering rules under named AFF supervision.</p>

                <div className="mt-4 space-y-4 flex-1">
                  
                  {/* Allowed Box */}
                  <div className="rounded-xl border border-[#CBE6D4] bg-[#F2FAF5] p-4 text-[#174B2E]">
                    <div className="flex items-center gap-2 font-bold text-[14px]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-4 h-4 text-[#1A633A]">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Allowed Roles &amp; Tasks</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13.5px] list-disc list-inside">
                      {CAMP_RULES.allowed.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Strictly Prohibited Box */}
                  <div className="rounded-xl border border-[#F2C9CE] bg-[#FFF3F4] p-4 text-[#7A1424]">
                    <div className="flex items-center gap-2 font-bold text-[14px]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-4 h-4 text-[#9A1B2E]">
                        <path d="M18 6 6 18M6 6l12 12" />
                      </svg>
                      <span>Strictly Prohibited</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13.5px] list-disc list-inside">
                      {CAMP_RULES.prohibited.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                </div>

                <p className="mt-4 text-[13px] font-medium text-[#4E3D45] flex items-start gap-2 bg-[#FDF1F5] p-3 rounded-lg border border-[#EBC7D6]">
                  <span className="text-[#8B1E4F] font-bold">ℹ</span>
                  <span>{CAMP_RULES.supervisionNote}</span>
                </p>
              </div>

            </div>
          </section>
        </PolicyReveal>

        {/* Row B: Cards 5 & 6 */}
        <PolicyReveal delay={0.2}>
          <div className="grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2 items-stretch">
            
            {/* Card 5: Privacy, Data Protection & Consultation Terms */}
            <section
              id="privacy"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)] flex flex-col h-full"
            >
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                5. Privacy, Data Protection &amp; Consultation Terms
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5C4A52] leading-[1.45]">
                Strict data minimization, confidentiality, and gynaecologist consultation guidelines.
              </p>

              <div className="mt-4 space-y-3 flex-1">
                {POLICY_SECTIONS.privacyAndConsultation.map((pt, idx) => (
                  <div key={idx} className="rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3.5">
                    <strong className="text-[13.5px] font-bold text-[#6D1036] block">{pt.label}</strong>
                    <span className="mt-0.5 text-[13px] text-[#4E3D45] block leading-[1.45]">{pt.text}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Card 6: Pre-Launch Confirmations & Governance */}
            <section
              id="governance"
              className="scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)] flex flex-col h-full"
            >
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
                6. Pre-Launch Confirmations &amp; Governance
              </h2>
              <p className="mt-1 text-[13.5px] text-[#5C4A52] leading-[1.45]">
                Verified checklist items and board-level governance confirmations prior to batch launch.
              </p>

              <ul className="mt-4 space-y-2.5 flex-1">
                {POLICY_SECTIONS.preLaunchConfirmations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 rounded-xl border border-[#F0DCE4] bg-[#FFFBFC] p-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8B1E4F] text-white text-[11px] font-bold">
                      ✓
                    </span>
                    <span className="text-[13px] text-[#4E3D45] leading-[1.45]">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>
        </PolicyReveal>

        {/* Bottom Action Bar */}
        <PolicyReveal delay={0.25}>
          <section className="relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] p-5 sm:p-6 lg:p-7 flex flex-col gap-4 md:gap-5 lg:flex-row lg:items-center lg:justify-between shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
            <div className="space-y-1">
              <h2 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#6D1036]">
                AFF Policy &amp; Governance Document
              </h2>
              <p className="text-[13px] text-[#6B4A57]">
                Asian Fertility Foundation (AFF), Dhaka • Official Programme Framework.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 lg:shrink-0">
              <Button
                type="button"
                disabled
                variant="outline-burgundy"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center opacity-70 cursor-not-allowed"
                title="Policy Guide PDF will be enabled prior to cohort launch"
              >
                Download Policy Guide (PDF)
              </Button>
              <Button
                href="/curriculum"
                variant="primary"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E4F] focus-visible:ring-offset-2"
              >
                View Full Curriculum →
              </Button>
            </div>
          </section>
        </PolicyReveal>

      </div>
    </main>
  );
}
