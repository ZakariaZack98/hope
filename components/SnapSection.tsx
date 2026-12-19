import React from "react";

export interface SnapSectionProps {
  id?: string;
  as?: "section" | "footer";
  className?: string;
  children: React.ReactNode;
}

/**
 * Full-viewport scroll-snap section on desktop/laptop (lg+) and
 * standard flowing section on mobile/tablet.
 *
 * Uses `min-h-dvh` + `overflow-x-clip` instead of fixed `h-screen overflow-hidden`
 * so content is never clipped on shorter laptop screens.
 */
export default function SnapSection({
  id,
  as = "section",
  className = "",
  children,
}: SnapSectionProps) {
  const Tag = as;

  return (
    <Tag
      id={id}
      className={`snap-section flex flex-col justify-center ${className}`}
    >
      {children}
    </Tag>
  );
}
