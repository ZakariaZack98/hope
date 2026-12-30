"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  id: string;
  label: string;
}

// হোমপেজের সংশ্লিষ্ট সেকশনগুলোর জন্য ন্যাভবারের লিঙ্কসমূহ
const NAV_ITEMS: NavItem[] = [
  { id: "journey", label: "16-Week Journey" },
  { id: "benefits", label: "Benefits" },
  { id: "safeguarding", label: "Safeguarding" },
  { id: "mission-governance", label: "About Us" },
  { id: "fees-and-seats", label: "Fees & Seats" },
];

export default function NavbarNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [activeId, setActiveId] = useState<string | null>(() => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && NAV_ITEMS.some((item) => item.id === hash)) {
        return hash;
      }
    }
    return null;
  });

  // কেবল হোমপেজে সক্রিয় সেকশন অনুযায়ী আন্ডারলাইন ইন্ডিকেটর হালনাগাদ করা হয়
  useEffect(() => {
    if (!isHome) return;

    const updateActive = () => {
      const midY = window.innerHeight / 2;

      // বর্তমানে দৃশ্যমান সেকশনগুলোর ভেতর মাঝখানের অবস্থানে কোনটি আছে তা যাচাই করা
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const el = document.getElementById(item.id);
        if (!el) continue;
        const parentStage = el.closest("section[aria-hidden], footer[aria-hidden]");
        if (parentStage?.getAttribute("aria-hidden") === "true") continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          setActiveId(item.id);
          return;
        }
      }

      const hash = window.location.hash.replace(/^#/, "");
      if (hash && NAV_ITEMS.some((item) => item.id === hash)) {
        setActiveId(hash);
      } else {
        // হিরো বা ন্যাভে না থাকা সেকশনে থাকলে কোনো ইন্ডিকেটর সক্রিয় থাকবে না
        setActiveId(null);
      }
    };

    updateActive();

    let rafId: number | null = null;
    // স্ক্রল ইভেন্টে অতিরিক্ত layout read এড়াতে requestAnimationFrame থ্রটলিং
    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActive();
      });
    };

    const handleStageChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "hero") {
        setActiveId(null);
        return;
      }
      if (detail && NAV_ITEMS.some((item) => item.id === detail)) {
        setActiveId(detail);
      } else {
        scheduleUpdate();
      }
    };

    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("popstate", scheduleUpdate);
    window.addEventListener("stagechange", handleStageChange);
    // ক্যাপচার ফেজে স্ক্রলযোগ্য SnapSection-এর ভেতরের স্ক্রল ইভেন্ট ধরা হয়
    document.addEventListener("scroll", scheduleUpdate, {
      passive: true,
      capture: true,
    });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("popstate", scheduleUpdate);
      window.removeEventListener("stagechange", handleStageChange);
      document.removeEventListener("scroll", scheduleUpdate, { capture: true });
    };
  }, [isHome]);

  return (
    <nav
      aria-label="Primary navigation"
      className="navbar-nav-links hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-600 transition-colors duration-300"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = isHome && activeId === item.id;
        const href = isHome ? `#${item.id}` : `/#${item.id}`;

        return (
          <Link
            key={item.id}
            href={href}
            data-active={isActive ? "true" : undefined}
            onClick={() => {
              if (isHome) setActiveId(item.id);
            }}
            className={`relative py-1 whitespace-nowrap transition-colors ${
              isActive ? "text-slate-900 font-semibold" : "hover:text-slate-900"
            }`}
          >
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className={`navbar-nav-indicator absolute -bottom-[3px] left-0 w-full h-[2.5px] bg-[#8E1245] rounded-full origin-left transition-[transform,opacity,background-color] duration-200 ease-out motion-reduce:transition-none ${
                isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
