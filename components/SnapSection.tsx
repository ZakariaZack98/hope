"use client";

import React, { createContext, useContext } from "react";
import { useStage } from "./SectionStage";

const SectionActiveContext = createContext<boolean>(true);

export function useSectionActive() {
  return useContext(SectionActiveContext);
}

export interface SnapSectionProps {
  id: string;
  as?: "section" | "footer";
  className?: string;
  /** Allow internal vertical scrolling on desktop (e.g. Orientation + Footer) */
  scrollable?: boolean;
  children: React.ReactNode;
}

/**
 * Full-viewport section on desktop/laptop (lg+) controlled by SectionStage,
 * and standard flowing section on mobile/tablet (< 1024px).
 *
 * Server Components can freely render inside `<SnapSection>` as children.
 */
export default function SnapSection({
  id,
  as = "section",
  className = "",
  scrollable = false,
  children,
}: SnapSectionProps) {
  const stage = useStage();
  const isDesktop = stage?.isDesktop ?? false;
  const isActive = stage ? stage.activeId === id : true;
  const isVisible = !isDesktop || (isActive && stage?.phase !== "gap");

  const Tag = as;

  return (
    <SectionActiveContext.Provider value={isActive}>
      <Tag
        id={id}
        data-scrollable={scrollable ? "true" : undefined}
        aria-hidden={isDesktop && !isActive ? true : undefined}
        className={`flex flex-col ${
          scrollable ? "justify-start" : "justify-center"
        } overflow-x-clip ${
          isDesktop
            ? `absolute inset-0 h-[100dvh] w-full ${
                scrollable ? "overflow-y-auto overflow-x-clip" : "overflow-clip"
              } ${
                isVisible
                  ? "visible pointer-events-auto z-10"
                  : "invisible pointer-events-none z-0"
              }`
            : "relative w-full"
        } ${className}`}
      >
        {children}
      </Tag>
    </SectionActiveContext.Provider>
  );
}
