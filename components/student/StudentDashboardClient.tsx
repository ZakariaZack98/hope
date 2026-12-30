/**
 * ফাইল: components/student/StudentDashboardClient.tsx
 * বিবরণ: স্টুডেন্ট ড্যাশবোর্ড ওভারভিউ (পরবর্তী ক্লাস, প্রগ্রেস সামারি ও সর্বশেষ নোটিশ)।
 */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { StudentDashboardOverviewDto } from "@/lib/student/service";
import { formatApiError } from "@/components/admin/formatApiError";
import { formatDateTimeDDMMYYYY } from "@/components/admin/dateFormat";

function isSafeMeetingHref(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.port !== "" || u.username || u.password) return false;
    const h = u.hostname.toLowerCase();
    return h === "zoom.us" || h.endsWith(".zoom.us") || h === "meet.google.com";
  } catch {
    return false;
  }
}

export default function StudentDashboardClient({
  initialData,
}: {
  initialData?: StudentDashboardOverviewDto;
}) {
  const [data, setData] = useState<StudentDashboardOverviewDto | null>(initialData ?? null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);
  const [showPasscode, setShowPasscode] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    // সার্ভার থেকে initialData পাওয়া গেলে মাউন্টে অতিরিক্ত API কল এড়ানো হয়
    if (initialData) return;
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/student/dashboard", {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load dashboard."));
          return;
        }
        setData(body);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading dashboard.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [initialData]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      setError("Could not copy to clipboard.");
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500 py-10 text-center">Loading your dashboard...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }
  if (!data) return null;

  const { profile, nextSession, progress, latestNotices } = data;
  const safeJoinUrl =
    nextSession && nextSession.meetingUrl && isSafeMeetingHref(nextSession.meetingUrl)
      ? nextSession.meetingUrl
      : null;

  return (
    <div className="space-y-6">
      {/* Cohort status */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
            Welcome back
          </p>
          <h2 className="text-xl font-serif font-bold text-[#2B1B24]">
            {profile.account.fullName}
          </h2>
        </div>
        {profile.batch ? (
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFF2F6] text-[#8E1245] border border-[#E5B8C8]">
            {profile.batch.code} · {profile.batch.name}
          </span>
        ) : (
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            Batch assignment pending
          </span>
        )}
      </div>

      {/* Grid: Next Class + Progress Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="bg-white border border-[#E6D6DD] rounded-2xl p-5 space-y-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-serif font-bold text-[#2B1B24]">Next Upcoming Class</h3>
            <Link href="/dashboard/schedules" className="text-xs font-semibold text-[#8E1245] hover:underline">
              View all →
            </Link>
          </div>
          {!profile.batch ? (
            <p className="text-sm text-slate-600">
              Once an admin assigns you to a batch, your upcoming classes and join links will appear here.
            </p>
          ) : !nextSession ? (
            <p className="text-sm text-slate-600">No upcoming scheduled classes right now.</p>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                  {nextSession.type} #{nextSession.classNumber}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF9FB] text-[#2B1B24] border border-[#E6D6DD]">
                  {formatDateTimeDDMMYYYY(nextSession.scheduledAt)}
                </span>
              </div>
              <p className="font-semibold text-[#2B1B24]">{nextSession.title}</p>
              <p className="text-xs text-slate-600">
                Instructor: {nextSession.instructorName} · {nextSession.durationMinutes} min
              </p>

              {nextSession.type === "ONLINE" && safeJoinUrl && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={safeJoinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-[10px] bg-[#8E1245] hover:bg-[#760E39] text-white text-xs font-semibold transition-colors"
                  >
                    Join {nextSession.meetingPlatform === "ZOOM" ? "Zoom" : "Google Meet"}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("next-url", safeJoinUrl)}
                    className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-xs font-semibold text-[#2B1B24] hover:border-[#8E1245]"
                  >
                    {copiedKey === "next-url" ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              )}

              {nextSession.type === "ONLINE" && safeJoinUrl && nextSession.meetingPasscode && (
                <div className="flex flex-wrap items-center gap-2 text-xs bg-[#FFF9FB] border border-[#E6D6DD] rounded-lg px-3 py-2">
                  <span className="text-slate-600">Passcode:</span>
                  <span className="font-mono font-semibold text-[#2B1B24]">
                    {showPasscode ? nextSession.meetingPasscode : "••••••"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPasscode((v) => !v)}
                    className="text-[#8E1245] font-semibold hover:underline"
                  >
                    {showPasscode ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("next-pw", nextSession.meetingPasscode!)}
                    className="text-[#8E1245] font-semibold hover:underline"
                  >
                    {copiedKey === "next-pw" ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}

              {nextSession.type !== "ONLINE" && nextSession.venue && (
                <p className="text-xs text-slate-700 bg-[#FFF9FB] border border-[#E6D6DD] rounded-lg px-3 py-2">
                  Venue: {nextSession.venue}
                </p>
              )}
            </div>
          )}
        </section>

        <section className="bg-white border border-[#E6D6DD] rounded-2xl p-5 space-y-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-serif font-bold text-[#2B1B24]">Attendance Snapshot</h3>
            <Link href="/dashboard/progress" className="text-xs font-semibold text-[#8E1245] hover:underline">
              Details →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-3">
              <p className="text-xl font-serif font-bold text-[#8E1245]">{progress.overall.attendancePercent}%</p>
              <p className="text-[11px] text-slate-600">Overall</p>
            </div>
            <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-3">
              <p className="text-lg font-bold text-[#2B1B24]">
                {progress.byType.ONLINE.attended}/{progress.byType.ONLINE.totalSessions}
              </p>
              <p className="text-[11px] text-slate-600">Online</p>
            </div>
            <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-3">
              <p className="text-lg font-bold text-[#2B1B24]">
                {progress.byType.PRACTICAL.attended}/{progress.byType.PRACTICAL.totalSessions}
              </p>
              <p className="text-[11px] text-slate-600">Practical</p>
            </div>
            <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-3">
              <p className="text-lg font-bold text-[#2B1B24]">
                {progress.byType.CAMP.attended}/{progress.byType.CAMP.totalSessions}
              </p>
              <p className="text-[11px] text-slate-600">Camp</p>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Status:{" "}
            <strong className={progress.attendanceEligible ? "text-emerald-700" : "text-amber-700"}>
              {progress.attendanceEligible ? "Attendance Requirement Met" : "In Progress"}
            </strong>{" "}
            · Final Quiz (≥60%) pending in a later phase.
          </p>
        </section>
      </div>

      {/* Latest Notices */}
      <section className="bg-white border border-[#E6D6DD] rounded-2xl p-5 space-y-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-serif font-bold text-[#2B1B24]">Latest Notices</h3>
          <Link href="/dashboard/notices" className="text-xs font-semibold text-[#8E1245] hover:underline">
            View all →
          </Link>
        </div>
        {latestNotices.length === 0 ? (
          <p className="text-sm text-slate-600">No published notices yet.</p>
        ) : (
          <div className="space-y-2.5">
            {latestNotices.map((n) => (
              <article
                key={n.id}
                className={`p-3.5 rounded-xl border ${
                  n.priority === "IMPORTANT"
                    ? "bg-rose-50/60 border-rose-200"
                    : "bg-[#FFF9FB] border-[#E6D6DD]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#2B1B24]">{n.title}</h4>
                  <span className="text-[11px] text-slate-500">
                    {formatDateTimeDDMMYYYY(n.publishedAt ?? n.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-slate-700 mt-1 whitespace-pre-wrap line-clamp-2">{n.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
