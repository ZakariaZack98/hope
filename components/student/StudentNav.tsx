/**
 * ফাইল: components/student/StudentNav.tsx
 * বিবরণ: স্টুডেন্ট ড্যাশবোর্ডের রেসপন্সিভ নেভিগেশন ট্যাব ও লগআউট বাটন।
 */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { formatApiError } from "@/components/admin/formatApiError";

const NAV_LINKS = [
  { href: "/dashboard", label: "Overview", exact: true },
  { href: "/dashboard/schedules", label: "Schedules", exact: false },
  { href: "/dashboard/progress", label: "Progress", exact: false },
  { href: "/dashboard/notices", label: "Notices", exact: false },
  { href: "/dashboard/certificates", label: "Certificates", exact: false },
  { href: "/dashboard/profile", label: "Profile", exact: false },
] as const;

export default function StudentNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError(null);
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setLogoutError(formatApiError(data, "Could not sign out. Please try again."));
        return;
      }
      router.push("/login");
      router.refresh();
    } catch {
      setLogoutError("Network error while signing out.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="space-y-2">
      <nav
        aria-label="Student dashboard sections"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6D6DD] pb-3"
      >
        <div className="flex flex-wrap items-center gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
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
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#8E1245] border border-[#8E1245]/40 hover:bg-[#FFF5F8] disabled:opacity-60 transition-colors"
        >
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </nav>
      {logoutError && (
        <p role="alert" className="text-xs text-rose-700 font-medium">
          {logoutError}
        </p>
      )}
    </div>
  );
}
