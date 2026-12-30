"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export interface NavbarShellProps {
  children: React.ReactNode;
}

/**
 * রুট এবং স্ক্রল অবস্থা অনুযায়ী ফিক্সড ন্যাভবারের ব্যাকগ্রাউন্ড নিয়ন্ত্রণ করে:
 * - হোমপেজ (`/`): শুরুতে স্বচ্ছ থাকে; যেকোনো স্ক্রলযোগ্য সেকশন স্ক্রল করলে
 *   orientation সেকশনে ডার্ক প্লাম এবং অন্য সেকশনগুলোতে হালকা ব্লাশ ব্যাকগ্রাউন্ড দেখায়।
 * - অন্যান্য পেজ: সর্বদা সলিড ব্লাশ (`#FBE4EE`) ব্যাকগ্রাউন্ড রাখে।
 */
export default function NavbarShell({ children }: NavbarShellProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrollState, setScrollState] = useState<{
    isScrolled: boolean;
    isDark: boolean;
  }>({ isScrolled: false, isDark: false });

  useEffect(() => {
    // অবস্থা অপরিবর্তিত থাকলে অপ্রয়োজনীয় রি-রেন্ডার এড়ানোর হেল্পার
    const updateScrollState = (isScrolled: boolean, isDark: boolean) => {
      setScrollState((prev) =>
        prev.isScrolled === isScrolled && prev.isDark === isDark
          ? prev
          : { isScrolled, isDark }
      );
    };

    const checkScroll = () => {
      if (isHome) {
        // বর্তমানে দৃশ্যমান স্ক্রলযোগ্য SnapSection খুঁজে বের করে তার scrollTop যাচাই করা
        const scrollableSections = Array.from(
          document.querySelectorAll<HTMLElement>('[data-scrollable="true"]')
        );
        const activeScrollable = scrollableSections.find(
          (el) => el.getAttribute("aria-hidden") !== "true"
        );

        if (activeScrollable) {
          const scrolled = activeScrollable.scrollTop > 2;
          updateScrollState(
            scrolled,
            scrolled && activeScrollable.id === "orientation"
          );
          return;
        }

        updateScrollState(false, false);
      } else {
        updateScrollState(window.scrollY > 2, false);
      }
    };

    checkScroll();
    // ক্যাপচার ফেজে যেকোনো অভ্যন্তরীণ overflow-y কন্টেইনারের স্ক্রল ইভেন্ট ধরা হয়
    document.addEventListener("scroll", checkScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("stagechange", checkScroll);

    return () => {
      document.removeEventListener("scroll", checkScroll, { capture: true });
      window.removeEventListener("stagechange", checkScroll);
    };
  }, [isHome]);

  const { isScrolled, isDark } = scrollState;
  const theme = isHome && isDark ? "dark" : "light";

  const surfaceClasses = isHome
    ? isScrolled
      ? isDark
        ? "bg-[#28121D]/90 backdrop-blur-md border-[#4B2B3A]/70 shadow-[0_8px_28px_rgba(20,6,14,0.28)]"
        : "bg-[#FFF5F7]/95 backdrop-blur-md border-[#EED8E1] shadow-[0_6px_24px_rgba(142,18,69,0.08)]"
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
