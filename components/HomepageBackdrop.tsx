"use client";

import React, { useEffect, useState } from "react";

export interface SectionTheme {
  id: string;
  gradientClass: string;
  orbColorClass: string;
  orbTransformClass: string;
}

/**
 * Ambient background presets for homepage sections.
 * To add a future section, append an entry here with a matching `<SnapSection id="...">`
 * and add the same id to `sectionIds` in `app/page.tsx`.
 */
export const SECTION_THEMES: SectionTheme[] = [
  {
    id: "hero",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_42%,#FBE4EE_0%,#FDF3F7_52%,#FFF9FB_100%)]",
    orbColorClass: "bg-[#F9D5E5]/45",
    orbTransformClass: "translate-x-0 translate-y-0 scale-100",
  },
  {
    id: "programme",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_40%,#FDEBF1_0%,#FEF6F9_54%,#FFFBFD_100%)]",
    orbColorClass: "bg-[#F7D2E1]/42",
    orbTransformClass: "translate-x-[6%] -translate-y-[4%] scale-105",
  },
  {
    id: "journey",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_50%_35%,#F5DCEB_0%,#FAF0F6_52%,#FFF8FB_100%)]",
    orbColorClass: "bg-[#EFC3DF]/40",
    orbTransformClass: "-translate-x-[8%] translate-y-[6%] scale-105",
  },
];

export interface HomepageBackdropProps {
  activeId?: string;
}

export default function HomepageBackdrop({ activeId }: HomepageBackdropProps) {
  const [observedId, setObservedId] = useState<string>(SECTION_THEMES[0].id);

  // On mobile (where SectionStage falls back to native scroll), sync via IntersectionObserver
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (mq.matches) return;

    const elements = SECTION_THEMES.map((theme) =>
      document.getElementById(theme.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setObservedId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -25% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentId = activeId ?? observedId;
  const activeTheme =
    SECTION_THEMES.find((theme) => theme.id === currentId) ?? SECTION_THEMES[0];

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#FFF9FB]"
      aria-hidden="true"
    >
      {/* Cross-fading full-viewport gradient layers (zero seams between sections) */}
      {SECTION_THEMES.map((theme) => {
        const isActive = theme.id === currentId;
        return (
          <div
            key={theme.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${theme.gradientClass} ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}

      {/* Single softly drifting ambient glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(820px,90vw)] h-[min(540px,72vh)]">
        <div
          className={`w-full h-full rounded-full blur-3xl transition-[transform,background-color] duration-1000 ease-out motion-reduce:transition-none ${activeTheme.orbColorClass} ${activeTheme.orbTransformClass}`}
        />
      </div>
    </div>
  );
}
