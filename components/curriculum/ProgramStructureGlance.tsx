import React from "react";
import { STRUCTURE_ITEMS } from "./curriculumData";

// প্রোগ্রামের কাঠামোর প্রতিটি আইটেমের জন্য SVG আইকন রেন্ডার করার হেল্পার ফাংশন
function renderStructureIcon(iconName: string) {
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
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export interface ProgramStructureGlanceProps {
  /** সেকশনের জন্য ঐচ্ছিক HTML id (যেমন কারিকুলাম পেজে "structure") */
  id?: string;
  /** অতিরিক্ত Tailwind ক্লাস যোগ করার জন্য */
  className?: string;
}

/**
 * 'Program Structure at a Glance' সেকশন।
 * ফুল কারিকুলাম পেজ এবং হোমপেজের ১৬-সপ্তাহের জার্নি সেকশন—উভয় জায়গাতেই এই কম্পোনেন্টটি ব্যবহার করা হয়।
 */
export default function ProgramStructureGlance({
  id,
  className = "",
}: ProgramStructureGlanceProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 relative z-10 rounded-[20px] border border-[#EFE0E6] bg-white/95 backdrop-blur-sm p-5 sm:p-6 lg:p-7 shadow-[0_8px_28px_-14px_rgba(139,30,79,0.12)] ${className}`}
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
              {renderStructureIcon(item.icon)}
            </div>
            <div>
              <dt className="text-[13.5px] font-bold text-[#2B1B24]">{item.label}</dt>
              <dd className="mt-0.5 text-[13px] text-[#5C4A52] leading-[1.4]">{item.detail}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
