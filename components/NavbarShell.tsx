"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export interface NavbarShellProps {
  children: React.ReactNode;
}

/**
 * Controls the fixed navbar surface across routes:
 * - Homepage (`/`): stays transparent over the hero and shifts to dark plum
 *   when the Orientation + Footer container scrolls down.
 * - Other pages: uses the solid blush page background (`#FBE4EE`) so
 *   scrolling content never shows through or overlaps behind the nav links.
 */
export default function NavbarShell({ children }: NavbarShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (isHome) {
        const orientationEl = document.getElementById("orientation");
        const sectionScroll = orientationEl ? orientationEl.scrollTop : 0;
        setIsScrolled(sectionScroll > 2);
      } else {
        setIsScrolled(window.scrollY > 2);
      }
    };

    checkScroll();
    // Capture phase catches scroll events from internal overflow-y containers (#orientation)
    document.addEventListener("scroll", checkScroll, { passive: true, capture: true });
    window.addEventListener("stagechange", checkScroll);

    return () => {
      document.removeEventListener("scroll", checkScroll, { capture: true });
      window.removeEventListener("stagechange", checkScroll);
    };
  }, [isHome]);

  const theme = isHome && isScrolled ? "dark" : "light";

  const surfaceClasses = isHome
    ? isScrolled
      ? "bg-[#28121D]/90 backdrop-blur-md border-[#4B2B3A]/70 shadow-[0_8px_28px_rgba(20,6,14,0.28)]"
      : "bg-transparent border-transparent"
    : isScrolled
      ? "bg-[#FBE4EE] border-[#EED8E1] shadow-[0_6px_24px_rgba(142,18,69,0.07)]"
      : "bg-[#FBE4EE] border-transparent";

  return (
    <header
      data-theme={theme}
      className={`group/nav fixed top-0 left-0 right-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${surfaceClasses}`}
    >
      {children}
    </header>
  );
}
