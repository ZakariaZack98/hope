import Image from "next/image";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import AboutReveal from "@/components/about/AboutReveal";
import {
  MISSION_GOALS,
  PROGRAMME_METRICS,
  TIMING_SEGMENTS,
  ONLINE_MODULES,
  PRACTICALS,
  CAMP_AND_CERTIFICATION_POINTS,
  SAFEGUARDING_POINTS,
  PUBLIC_HELPLINES,
  GYNAECOLOGIST_SUPPORT_POINTS,
} from "@/components/about/aboutData";

const goalIcons: Record<string, string> = {
  stethoscope: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14 2 4"/></svg>`,
  lightbulb: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M18.5 2.01l1.7 16.83a2 2 0 0 1-2 1.74H7a2 2 0 0 1-2-1.74L2.5 12.01l1.7-16.83a2 2 0 0 1 2-1.74h.07"/><path d="M18.5 2.01l1.7 16.83"/></svg>`,
  bandage: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11l-3.5 3.5L4 22l3.5 3.5"/><path d="M21 11l-3.5-3.5L20 12l-3.5 3.5"/></svg>`,
  handshake: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M2 12A10 10 0 1 1 22 12"/></svg>`,
};

const metricIcons: Record<string, string> = {
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="20" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="10"/><line x1="8" y1="2" x2="8" y2="10"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><path d="M21 21l-5-5m0-5l-5 5"/></svg>`,
  doctor: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="4"/><path d="M12 17v5"/><path d="M19.07 11.25a10 10 0 1 1 1.94-3.19"/></svg>`,
  kit: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="2" ry="2"/><line x1="9" y1="12" x2="9" y2="15"/><line x1="15" y1="12" x2="15" y2="15"/></svg>`,
  certificate: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
};

export const metadata = {
  title: "About Our Mission | HOPE — AFF Health Ambassador Programme",
  description:
    "Educate and refer, never diagnose. Learn how the 16-week HOPE by AFF programme equips adolescent girls in Classes 8–9 in Dhaka with health literacy, safe practicals, and safeguarding.",
};

export default function AboutPage() {
  return (
    <main className="relative z-0 min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_50%_0%,#FBE4EE_0%,#FDF3F7_38%,#FFF9FB_100%)] text-[#2B1B24]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-24 md:pb-16 lg:pb-20 space-y-5 md:space-y-6">
        <AboutReveal immediate>
          <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
            {/* Hero Split: eyebrow + headline + image */}
            <div className="grid grid-cols-1 gap-7 md:gap-8 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 xl:gap-12 pt-4 pb-2">
              <div>
                <Pill variant="badge" size="md">
                  HEALTH EDUCATION &amp; EMPOWERMENT PROGRAMME
                </Pill>
                <h1 className="mt-4 font-serif text-[34px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] font-bold leading-[1.08] lg:leading-[1.06] tracking-[-0.02em] text-[#6D1036]">
                  Educate and refer, never diagnose.
                </h1>
                <p className="mt-4 max-w-[50ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#4E3D45]">
                  HOPE by AFF is a structured health education course for adolescent girls in Classes 8–9, developed by the Asian Fertility Foundation (AFF) in Dhaka.
                </p>
              </div>

              <div>
                <figure className="relative z-10 overflow-hidden rounded-[22px] border-2 border-white bg-[#FCEEF3] shadow-[0_18px_46px_-14px_rgba(142,18,69,0.18)]">
                  <Image
                    src="/about_mission_illustration.avif"
                    alt="Three schoolgirls in uniform carrying HOPE books and a first-aid kit beside a smiling female doctor under an AFF Health Ambassador banner"
                    width={1344}
                    height={756}
                    sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) min(720px, calc(100vw - 48px)), min(580px, 46vw)"
                    priority
                    className="block w-full h-auto aspect-[16/9] object-cover object-top"
                  />
                </figure>
              </div>
            </div>
          </div>
        </AboutReveal>

        <AboutReveal>
          <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
            {/* Card 1: Our Mission & Goals */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.35fr] lg:items-center lg:gap-8 xl:gap-10">
              <div>
                <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036]">
                  Our Mission &amp; Goals
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5C4B53]">
                  Equipping young girls with reliable health knowledge, body literacy, and safe emergency response skills.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MISSION_GOALS.map((goal) => (
                  <li
                    key={goal.id}
                    className="flex items-center gap-3 rounded-[14px] border border-[#F0DCE4] bg-[#FFFBFC] px-4 py-3.5 min-h-[56px] text-[13.5px] sm:text-[14px] font-semibold leading-[1.35] text-[#2B1B24]"
                  >
                    <span
                      className="shrink-0 text-[#8E1245]"
                      dangerouslySetInnerHTML={{ __html: goalIcons[goal.icon] || "" }}
                    />
                    <span>{goal.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AboutReveal>

        <AboutReveal>
          <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
            {/* Card 2: How the Programme Works */}
            <div>
              <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036]">
                How the Programme Works
              </h2>
              <p className="mt-1 text-[14px] text-[#5C4B53]">
                12 Online Classes &bull; 4 Hands-on Practicals &bull; 1 Medical Camp Shift
              </p>
              <dl className="mt-5 pt-5 border-t border-[#EFE0E6] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#EFE0E6]">
                {PROGRAMME_METRICS.map((metric) => (
                  <div key={metric.id} className="flex flex-col items-center text-center px-2 lg:px-4">
                    <div className="w-8 h-8 rounded-md flex items-center justify-center mb-2 text-[#8E1245]">
                      <span dangerouslySetInnerHTML={{ __html: metricIcons[metric.icon] || "" }} />
                    </div>
                    <dt className="text-[13px] font-bold leading-tight text-[#6D1036]">{metric.label}</dt>
                    <dd className="text-[13px] font-medium leading-tight text-[#5C4B53] mt-0.5 whitespace-nowrap">
                      {metric.detail || ""}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[13px] text-[#6D1036] italic">
                Educational programme only — completion does not grant a medical or nursing licence. Ambassadors educate and refer; they never diagnose or prescribe.
              </p>
            </div>
          </div>
        </AboutReveal>

        <AboutReveal>
          <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
            {/* Card 3: 12 Weekly Online Classes */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#6D1036]">
                  12 Weekly Online Classes (45-min each)
                </h2>
                <p className="mt-1 text-[14px] text-[#5C4B53]">
                  Structured curriculum delivered by qualified doctors and educators.
                </p>
              </div>

              <dl
                className="flex flex-wrap gap-2 sm:grid sm:grid-cols-5 sm:gap-0 sm:divide-x sm:divide-[#EFE0E6] rounded-xl border border-[#EFE0E6] bg-[#FFF8FA] p-2 sm:p-0 lg:shrink-0"
                aria-label="45-minute class timing breakdown"
              >
                {TIMING_SEGMENTS.map((segment) => (
                  <div key={segment.minutes} className="flex flex-col items-center justify-center text-center rounded-lg bg-white sm:bg-transparent px-3 py-1.5 sm:px-3 sm:py-2 min-w-[78px] sm:min-w-0">
                    <dt className="text-[13px] font-bold leading-tight text-[#6D1036]">{segment.label}</dt>
                    <dd className="text-[13px] font-medium leading-tight text-[#5C4B53] mt-0.5 whitespace-nowrap">{segment.minutes}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
              {ONLINE_MODULES.map((module) => (
                <li
                  key={module.number}
                  className="flex items-center gap-2.5 min-h-[48px] xl:min-h-[52px] rounded-[12px] border border-[#F0DCE4] bg-[#FFFBFC] px-3.5 py-2.5 text-[13.5px] lg:text-[13px] font-medium leading-[1.3] text-[#2B1B24]"
                >
                  <span className="shrink-0 text-base" aria-hidden="true">{module.icon}</span>
                  <span>{module.number}. {module.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </AboutReveal>

        <AboutReveal>
          <div className="grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2">
            {/* Paired Row A — Left: 4 Hands-On Practicals */}
            <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036] mb-3">
                4 Hands-On Practicals
              </h2>
              <ol className="space-y-3">
                {PRACTICALS.map((practical) => (
                  <li
                    key={practical.code}
                    className="flex items-start gap-2.5 rounded-[12px] border border-[#F0DCE4] bg-[#FFFBFC] p-3.5 text-[13.5px] font-medium text-[#2B1B24]"
                  >
                    <span className="font-bold text-[#8E1245] shrink-0">{practical.code}:</span>
                    <div>
                      <strong className="text-[#2B1B24]">{practical.title}</strong>
                      <p className="text-[13px] text-[#5C4B53] mt-0.5">{practical.summary}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Paired Row A — Right: Medical Camp Volunteering & Certification */}
            <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036] mb-3">
                Medical Camp Volunteering &amp; Certification
              </h2>
              <ul className="space-y-3">
                {CAMP_AND_CERTIFICATION_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#2B1B24]">
                    <span className="text-[#8E1245] font-bold mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AboutReveal>

        <AboutReveal>
          <div className="grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-2">
            {/* Paired Row B — Left: Safeguarding & Child Protection */}
            <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036] mb-3">
                Safeguarding &amp; Child Protection
              </h2>
              <ul className="space-y-3 mb-4">
                {SAFEGUARDING_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#2B1B24]">
                    <span className="text-[#8E1245] font-bold mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#EFE0E6]">
                <p className="text-[12.5px] font-semibold text-[#6D1036] mb-2">Public National Helplines:</p>
                <div className="flex flex-wrap gap-2">
                  {PUBLIC_HELPLINES.map((h) => (
                    <a
                      key={h.number}
                      href={`tel:${h.number}`}
                      className="inline-flex items-center gap-1.5 min-h-[48px] rounded-full border border-[#EBC7D6] bg-[#FFF5F8] px-4 py-2 text-[13.5px] font-semibold text-[#6D1036] hover:bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E1245] focus-visible:ring-offset-2 focus-visible:relative focus-visible:z-20 transition-colors"
                    >
                      <span>{h.number}</span>
                      <span className="text-xs font-normal text-[#5C4B53]">({h.label})</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Paired Row B — Right: Gynaecologist Support */}
            <div className="relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/90 p-5 sm:p-6 lg:p-7 shadow-[0_10px_30px_-14px_rgba(142,18,69,0.12)]">
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#6D1036] mb-3">
                Gynaecologist Support
              </h2>
              <ul className="space-y-3">
                {GYNAECOLOGIST_SUPPORT_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#2B1B24]">
                    <span className="text-[#8E1245] font-bold mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AboutReveal>

        <AboutReveal>
          {/* Bottom CTA Card */}
          <div className="relative z-10 rounded-[20px] border border-[#EBC7D6] bg-[#FDF1F5] px-5 py-8 sm:px-8 sm:py-9 text-center shadow-[0_10px_30px_-14px_rgba(142,18,69,0.10)]">
            <h2 className="text-[20px] sm:text-[24px] lg:text-[28px] font-bold leading-[1.06] text-[#2B1B24] mb-3">
              Explore Registration &amp; Batches
            </h2>
            <p className="max-w-[55ch] mx-auto text-[14px] text-[#5C4B53] mb-6">
              Join the movement of adolescent health empowerment. Secure your spot in our upcoming doctor-led batches.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3">
              <Button
                href="/#fees-and-seats"
                variant="primary"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E1245] focus-visible:ring-offset-2"
              >
                Explore Registration &amp; Batches &rarr;
              </Button>
              <Button
                type="button"
                disabled
                variant="outline-burgundy"
                shape="rounded"
                size="md"
                className="min-h-[48px] px-6 justify-center"
                title="Programme Guide PDF will be enabled prior to cohort launch"
              >
                Download Programme Guide (PDF)
              </Button>
            </div>
            <p className="mt-5 text-[12px] text-[#6D1036]">
              Developed by Asian Fertility Foundation (AFF), Dhaka &bull; Pre-launch educational initiative. Dates, venues, and cohort details are subject to confirmation prior to launch.
            </p>
          </div>
        </AboutReveal>
      </div>
    </main>
  );
}
