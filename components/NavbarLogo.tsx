"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// ন্যাভবার লোগো লিঙ্ক: হোমপেজে ক্লিক করলে সরাসরি শুরুতে (#hero) এবং অন্য পেজে হোমপেজে নিয়ে যায়
export default function NavbarLogo() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const handleClick = () => {
    if (!isHome) return;
    // স্ক্রলযোগ্য হিরো কন্টেইনারকে শীর্ষে নিয়ে আসা
    const heroEl = document.getElementById("hero");
    if (heroEl && heroEl.scrollTop > 0) {
      heroEl.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href={isHome ? "#hero" : "/"}
      onClick={handleClick}
      className="flex items-center gap-2.5 group"
    >
      <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shadow-xs group-hover:scale-105 transition-transform">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v6m-3-3h6"
          />
        </svg>
      </div>
      <span className="navbar-brand-text text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300">
        HOPE
      </span>
    </Link>
  );
}
