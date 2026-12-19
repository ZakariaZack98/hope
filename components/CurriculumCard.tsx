import React from "react";

export interface CurriculumCardProps {
  phase: string;
  weeks: string;
  title: string;
  description?: string;
  bullets: string[];
  bottomTag: string;
  theme: "coral" | "teal" | "burgundy";
  icon: React.ReactNode;
}

const THEME_STYLES = {
  coral: {
    badgeBg: "bg-[#E25859] text-white",
    iconBg: "bg-[#FFE8E8] text-[#D43B3C]",
    borderHover: "hover:border-[#E25859]",
    tagBg: "bg-[#FFF4F4] text-[#7A2223] border border-[#FAD4D4]",
    phaseColor: "text-[#D43B3C]",
    headerBg: "bg-[#FFF9F9]",
  },
  teal: {
    badgeBg: "bg-[#2A857D] text-white",
    iconBg: "bg-[#E0F4F2] text-[#1D7971]",
    borderHover: "hover:border-[#2A857D]",
    tagBg: "bg-[#F0FAF9] text-[#134D48] border border-[#C5EDE8]",
    phaseColor: "text-[#1D7971]",
    headerBg: "bg-[#F7FCFC]",
  },
  burgundy: {
    badgeBg: "bg-[#931248] text-white",
    iconBg: "bg-[#FCE7F0] text-[#931248]",
    borderHover: "hover:border-[#931248]",
    tagBg: "bg-[#FFF4F7] text-[#5C0A2D] border border-[#F2D0DF]",
    phaseColor: "text-[#931248]",
    headerBg: "bg-[#FAFAFB]",
  },
};

export default function CurriculumCard({
  phase,
  weeks,
  title,
  bullets,
  bottomTag,
  theme,
  icon,
}: CurriculumCardProps) {
  const styles = THEME_STYLES[theme];

  return (
    <div
      className={`relative bg-white rounded-[24px] border border-[#F2DCE5] shadow-[0_16px_40px_rgba(147,18,72,0.08)] p-5 sm:p-6 lg:p-4 xl:p-5 2xl:p-6 flex flex-col justify-between transition-all duration-300 ${styles.borderHover} w-full h-full max-w-[380px] lg:max-w-[400px]`}
    >
      <div>
        {/* Top Header: Phase Label & Weeks Badge */}
        <div className="flex items-center justify-between gap-2 mb-3 xl:mb-4">
          <span className={`text-[10.5px] sm:text-[11px] xl:text-[12px] font-bold tracking-[0.06em] uppercase ${styles.phaseColor}`}>
            {phase}
          </span>
          <span className={`shrink-0 px-2.5 py-0.5 xl:px-3 xl:py-1 rounded-full text-[11px] xl:text-xs font-semibold shadow-xs ${styles.badgeBg}`}>
            {weeks}
          </span>
        </div>

        {/* Icon & Title Area */}
        <div className="flex flex-col items-center text-center mb-3 xl:mb-5">
          <div className={`w-12 h-12 xl:w-14 xl:h-14 rounded-full flex items-center justify-center mb-2.5 xl:mb-3 shadow-xs ${styles.iconBg}`}>
            {icon}
          </div>
          <h3 className="font-serif font-bold text-[20px] sm:text-[22px] lg:text-[18px] xl:text-[21px] 2xl:text-[23px] text-[#1F1A24] tracking-[-0.01em] leading-tight">
            {title}
          </h3>
        </div>

        {/* Bullet Points */}
        <ul className="space-y-1.5 xl:space-y-2.5 mb-3.5 xl:mb-5 text-left">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start text-[13px] xl:text-[13.5px] text-[#4A3B44] leading-[1.45]">
              <span className={`inline-block w-1.5 h-1.5 rounded-full mt-1.5 mr-2 shrink-0 ${theme === "coral" ? "bg-[#E25859]" : theme === "teal" ? "bg-[#2A857D]" : "bg-[#931248]"}`} />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Tag / Pill */}
      <div className={`mt-auto rounded-xl px-3 py-2 xl:px-4 xl:py-2.5 text-center text-[12px] xl:text-[13px] font-medium flex items-center justify-center gap-2 ${styles.tagBg}`}>
        <span>{bottomTag}</span>
      </div>
    </div>
  );
}
