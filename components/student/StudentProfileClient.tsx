/**
 * ফাইল: components/student/StudentProfileClient.tsx
 * বিবরণ: স্টুডেন্টের রিড-অনলি প্রোফাইল, ব্যাচ সারাংশ, পাসওয়ার্ড পরিবর্তন লিংক ও লগআউট বাটন।
 */
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import type { StudentProfileDto } from "@/lib/student/service";
import { formatApiError } from "@/components/admin/formatApiError";
import { formatDateDDMMYYYY, formatDateTimeDDMMYYYY } from "@/components/admin/dateFormat";

export default function StudentProfileClient() {
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfileDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/student/profile", {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load profile."));
          return;
        }
        setProfile(body);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading profile.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(formatApiError(data, "Could not sign out. Please try again."));
        return;
      }
      router.push("/login");
      router.refresh();
    } catch {
      setError("Network error while signing out.");
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500 py-10 text-center">Loading profile...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }
  if (!profile) return null;

  return (
    <div className="space-y-5 max-w-2xl">
      <section className="bg-white border border-[#E6D6DD] rounded-2xl p-6 space-y-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="flex items-center justify-between border-b border-[#E6D6DD] pb-3">
          <h2 className="text-lg font-serif font-bold text-[#2B1B24]">Account Information</h2>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF9FB] border border-[#E6D6DD] text-slate-600">
            Read-only
          </span>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Full Name</dt>
            <dd className="font-semibold text-[#2B1B24]">{profile.account.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Login Email</dt>
            <dd className="font-mono text-xs text-[#2B1B24] mt-0.5">{profile.account.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Last Sign-In</dt>
            <dd className="text-[#2B1B24]">{formatDateTimeDDMMYYYY(profile.account.lastLoginAt)}</dd>
          </div>
          {profile.enrollment && (
            <div>
              <dt className="text-xs text-slate-500">Enrollment Status</dt>
              <dd className="text-[#2B1B24]">
                {profile.enrollment.status}
                {profile.enrollment.enrolledAt
                  ? ` (${formatDateDDMMYYYY(profile.enrollment.enrolledAt)})`
                  : ""}
              </dd>
            </div>
          )}
        </dl>
        <p className="text-xs text-slate-500">
          Identity and enrollment details are read-only to protect guardian-verified records. Contact AFF support if anything needs updating.
        </p>
      </section>

      <section className="bg-white border border-[#E6D6DD] rounded-2xl p-6 space-y-3 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <h2 className="text-lg font-serif font-bold text-[#2B1B24]">Assigned Batch</h2>
        {profile.batch ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Batch</dt>
              <dd className="font-semibold text-[#8E1245]">
                {profile.batch.code} — {profile.batch.name}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Status</dt>
              <dd className="text-[#2B1B24]">{profile.batch.status}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Programme Dates</dt>
              <dd className="text-[#2B1B24]">
                {formatDateDDMMYYYY(profile.batch.startDate)} → {formatDateDDMMYYYY(profile.batch.endDate)}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-slate-600">Batch assignment pending.</p>
        )}
      </section>

      <div className="flex flex-wrap gap-3">
        <Button href="/change-password" variant="primary" size="sm" shape="rounded">
          Change Password
        </Button>
        <Button
          type="button"
          variant="outline-burgundy"
          size="sm"
          shape="rounded"
          disabled={loggingOut}
          onClick={handleLogout}
        >
          {loggingOut ? "Signing out..." : "Logout"}
        </Button>
      </div>
    </div>
  );
}
