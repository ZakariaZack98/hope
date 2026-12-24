"use client";

import React, { useEffect, useState } from "react";

export interface NavbarShellProps {
  children: React.ReactNode;
}

/**
 * Transitions the fixed navbar from translucent frosted glass to a crisp solid
 * white bar when the page (or a scrollable section like Orientation + Footer)
 * scrolls down, preventing dark footer content from bleeding behind the links.
 */
export default function NavbarShell({ children }: NavbarShellProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const orientationEl = document.getElementById("orientation");
      const sectionScroll = orientationEl ? orientationEl.scrollTop : 0;
      setIsScrolled(sectionScroll > 2);
    };

    checkScroll();
    // Capture phase catches scroll events from internal overflow-y containers (#orientation)
    document.addEventListener("scroll", checkScroll, { passive: true, capture: true });
    window.addEventListener("stagechange", checkScroll);

    return () => {
      document.removeEventListener("scroll", checkScroll, { capture: true });
      window.removeEventListener("stagechange", checkScroll);
    };
  }, []);

  return (
    <header
      data-theme={isScrolled ? "dark" : "light"}
      className={`group/nav fixed top-0 left-0 right-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
        isScrolled
          ? "bg-[#28121D]/90 backdrop-blur-md border-[#4B2B3A]/70 shadow-[0_8px_28px_rgba(20,6,14,0.28)]"
          : "bg-transparent border-transparent"
      }`}
    >
      {children}
    </header>
  );
}
