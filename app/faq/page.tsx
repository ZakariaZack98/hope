import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import FaqAccordion, { FaqItem } from "@/components/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "Parent FAQ & Handbook | HOPE — AFF Health Ambassador Programme",
  description:
    "Parent guide and frequently asked questions for the 16-week HOPE by AFF Health Ambassador Programme for adolescent girls in Classes 8–9.",
};

const QUICK_FACTS = [
  { label: "Duration", value: "16 Weeks (1 class/week)" },
  { label: "Students", value: "Classes 8–9 · 15 girls/batch" },
  { label: "Delivery", value: "12 online + 4 offline practicals" },
  { label: "Fieldwork", value: "≥1 AFF free medical camp" },
];

const GENERAL_FAQS: FaqItem[] = [
  {
    question: "What is HOPE by AFF, and who is it for?",
    answer:
      "HOPE (Health, Opportunities, Protection & Education) is a 16-week health education, practical skills, and supervised community leadership programme by the Asian Fertility Foundation (AFF) for adolescent girls in Classes 8–9. Each batch is capped at 15 girls and taught by professionally trained doctors.",
  },
  {
    question: "Does completing HOPE make my daughter a medical provider?",
    answer:
      "No. Our guiding rule is “Educate and refer, never diagnose.” A Health Ambassador is a trained peer educator and non-clinical volunteer. The Health Ambassador Certificate recognises completion of an educational and volunteering course—it is not a medical or first-aid professional licence.",
  },
  {
    question: "What is the weekly schedule and class format?",
    answer:
      "The programme runs for 16 weeks with one 45-minute online theory class per week (12 classes total, each with a matching reading chapter). Every online class follows a predictable structure: 5 min recap, 20 min doctor-led lesson, 10 min group activity, 7 min Q&A (including anonymous questions) and myth check, and 3 min key message, warning signs, and homework.",
  },
  {
    question: "What happens in the 4 offline practical trainings?",
    answer:
      "Students complete four supervised, small-group (groups of 5) in-person trainings led by trained doctors: (1) Basic First Aid (cuts, burns, nosebleed, fainting, sprain, animal/snakebite response), (2) CPR & Emergency Response on manikins plus choking steps, (3) Blood Pressure Measurement (recording only—doctors review readings), and (4) Blood Glucose Screening Awareness (observation only—no finger pricks by students).",
  },
  {
    question: "What is required to earn the Health Ambassador Certificate?",
    answer:
      "To graduate, students must attend at least 10 of 12 online classes and complete homework, attend all 4 practical trainings and pass each skill check, attend and volunteer at least once at an AFF free medical camp, and score at least 60% on the final quiz. Any missed requirement can be completed with a later batch.",
  },
  {
    question: "What is the course fee, and are sponsored seats available?",
    answer:
      "The proposed fee is BDT 1,000 one-time per student (final fee, registration process, and batch calendar are confirmed by AFF before enrolment opens). Sponsored seats are reserved so cost is never a barrier for eligible families.",
  },
];

const SAFETY_FAQS: FaqItem[] = [
  {
    question: "Are online classes recorded or open to the public?",
    answer:
      "No. Online classes are never recorded without consent, and there is zero private one-to-one online contact between adults and participants. Class links are shared through registered parents or guardians.",
  },
  {
    question: "Do parents give consent before enrolment and camp volunteering?",
    answer:
      "Yes. Written parent or guardian consent—and the girl's own agreement—are collected before enrolment. Medical camp volunteering also requires written guardian consent, a named AFF supervisor, safe pre-arranged travel, and strict patient privacy.",
  },
  {
    question: "What are students allowed (and not allowed) to do at medical camps?",
    answer:
      "After completing all four practical trainings, students may register visitors, guide queues, distribute health leaflets, demonstrate handwashing, and record approved information under supervision. They may never diagnose, prescribe, give treatment advice, or handle blood, needles, or sharps.",
  },
  {
    question: "How does the free gynaecologist consultation work?",
    answer:
      "Enrolled students receive a free gynaecologist consultation during the course, and certified Health Ambassadors receive a free lifetime gynaecologist consultation (subject to AFF confirmation of booking method, visit limits, test/medicine exclusions, and service continuity). Girls under 18 require parent or guardian consent, and a parent, guardian, or female attendant may be present. Consultations remain private and are shared only with consent or when needed to protect the girl's safety.",
  },
  {
    question: "What if we have a cultural question or want to opt out of a topic?",
    answer:
      "All reading chapters and slides are age-appropriate and reviewed by qualified clinicians. Parents are invited to the Mothers' Orientation and can preview materials in advance, ask questions directly, or opt their daughter out of any specific topic.",
  },
];

const HANDBOOK_CHECKLIST = [
  {
    title: "Before Enrolment",
    points: [
      "Attend the free Mothers' Orientation or review the advance curriculum preview.",
      "Submit written parent/guardian consent alongside your daughter's own agreement.",
      "Confirm safe travel arrangements and return times for all 4 offline practicals.",
    ],
  },
  {
    title: "During the 16 Weeks",
    points: [
      "Ensure a quiet, supportive spot for each 45-minute weekly online class.",
      "Encourage your daughter to use the anonymous Q&A whenever she has questions.",
      "Support timely completion of the short chapter readings and homework.",
    ],
  },
  {
    title: "Camp Volunteering & Safety",
    points: [
      "Confirm the named AFF supervisor and written consent before any camp shift.",
      "Remind your daughter of the core rule: educate and refer, never diagnose or treat.",
      "Save Bangladesh emergency helplines: 999 (Emergency), 109 (Women & Children), 1098 (Child Helpline).",
    ],
  },
];

export default function FaqHandbookPage() {
  return (
    <main className="relative z-0 min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_0%,#FBE4EE_0%,#FDF3F7_38%,#FFF9FB_100%)] text-[#2B1B24]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6">
        {/* Hero Header */}
        <header className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-6 sm:p-8 lg:p-10 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
          <div className="max-w-3xl space-y-4">
            <Pill variant="badge" size="md">
              PARENT FAQ &amp; HANDBOOK
            </Pill>
            <h1 className="font-serif text-[32px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.08] tracking-[-0.02em] text-[#6D1036]">
              Everything parents need to know about HOPE.
            </h1>
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]">
              A practical guide to the 16-week AFF Health Ambassador Programme for
              girls in Classes 8–9—covering curriculum, safety boundaries,
              supervision, consultations, and certification. Core rule:{" "}
              <strong className="font-semibold text-[#6D1036]">
                Educate and refer, never diagnose.
              </strong>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-[#F0D5DF] bg-[#FCEEF3]/65 px-4 py-3"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8E1245]">
                  {fact.label}
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#2B1B24]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Parent Handbook Checklist */}
        <section className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-8 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
          <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036] mb-5">
            Parent Handbook: Step-by-Step Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HANDBOOK_CHECKLIST.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#F0DCE4] bg-[#FFFBFC] p-5"
              >
                <h3 className="text-[14px] font-bold uppercase tracking-[0.04em] text-[#8E1245] mb-3">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#4E3D45]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C85A7F] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ: Programme & Curriculum */}
        <section className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-8 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
          <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036] mb-2">
            Programme &amp; Curriculum FAQs
          </h2>
          <FaqAccordion items={GENERAL_FAQS} />
        </section>

        {/* FAQ: Safeguarding, Consent & Support */}
        <section className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 p-5 sm:p-6 lg:p-8 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
          <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036] mb-2">
            Safeguarding, Privacy &amp; Consultation FAQs
          </h2>
          <FaqAccordion items={SAFETY_FAQS} />
        </section>

        {/* Bottom Help & Navigation Banner */}
        <section className="relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] p-5 sm:p-6 lg:p-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between shadow-[0_10px_30px_-14px_rgba(142,18,69,0.11)]">
          <div className="space-y-1">
            <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036]">
              Want to explore the full details?
            </h2>
            <p className="text-[14px] text-[#4E3D45]">
              Emergency helplines:{" "}
              <strong className="text-[#6D1036]">999</strong> (Emergency) &bull;{" "}
              <strong className="text-[#6D1036]">109</strong> (Violence against women &amp; children) &bull;{" "}
              <strong className="text-[#6D1036]">1098</strong> (Child helpline).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/curriculum" variant="primary" shape="pill" size="md">
              View Full Curriculum
            </Button>
            <Button href="/policy" variant="outline-burgundy" shape="pill" size="md">
              Read Policy Framework
            </Button>
            <Link
              href="/"
              className="text-[13.5px] font-semibold text-[#6D1036] hover:underline underline-offset-4 px-2"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
