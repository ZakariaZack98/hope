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
        aria-hidden={isDesktop && !isActive ? true : undefined}
        className={`flex flex-col justify-start lg:justify-center overflow-x-clip ${
          isDesktop
            ? `absolute inset-0 min-h-[100dvh] w-full overflow-y-auto lg:overflow-hidden ${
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
