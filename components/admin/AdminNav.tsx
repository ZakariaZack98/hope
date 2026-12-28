/**
 * ফাইল: components/admin/AdminNav.tsx
 * বিবরণ: অ্যাডমিন ড্যাশবোর্ডের সেকশনগুলোর মধ্যে নেভিগেশন ট্যাব।
 */
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/admin/enrollments", label: "Enrollments" },
  { href: "/admin/batches", label: "Batches" },
  { href: "/admin/schedules", label: "Schedules" },
  { href: "/admin/notices", label: "Notices" },
  { href: "/admin/attendance", label: "Attendance" },
  { href: "/admin/progress", label: "Progress" },
  { href: "/admin/certificates", label: "Certificates" },
] as const;

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin sections"
      className="flex flex-wrap items-center gap-2 border-b border-[#E6D6DD] pb-3"
    >
      {NAV_LINKS.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
              isActive
                ? "bg-[#8E1245] text-white"
                : "bg-white text-[#2B1B24] border border-[#E6D6DD] hover:bg-[#FFF5F8] hover:border-[#D4B8C4]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
