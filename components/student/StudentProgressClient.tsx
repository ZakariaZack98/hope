/**
 * ফাইল: components/student/StudentProgressClient.tsx
 * বিবরণ: স্টুডেন্টের নিজস্ব উপস্থিতি ব্রেকডাউন ও সেশনভিত্তিক ইতিহাস।
 */
"use client";

import React, { useEffect, useState } from "react";
import type { StudentProgressResponseDto } from "@/lib/student/service";
import { formatApiError } from "@/components/admin/formatApiError";
import { formatDateTimeDDMMYYYY } from "@/components/admin/dateFormat";

const ATT_BADGE: Record<string, string> = {
  PRESENT: "bg-emerald-50 text-emerald-800 border-emerald-200",
  LATE: "bg-amber-50 text-amber-800 border-amber-200",
  EXCUSED: "bg-sky-50 text-sky-800 border-sky-200",
  ABSENT: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function StudentProgressClient() {
  const [data, setData] = useState<StudentProgressResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/student/progress", {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load progress."));
          return;
        }
        setData(body);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading progress.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500 py-10 text-center">Loading your progress...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }
  if (!data) return null;

  const { progress, history, hasBatch } = data;

  return (
    <div className="space-y-6">
      {!hasBatch && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 text-sm">
          Batch assignment is pending. Your progress will begin updating as soon as you are assigned to a batch.
        </div>
      )}

      {/* Breakdown Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
          <p className="text-xs text-slate-500">Overall Attendance</p>
          <p className="text-2xl font-serif font-bold text-[#8E1245] mt-1">
            {progress.overall.attendancePercent}%
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {progress.overall.attended} / {progress.overall.totalSessions} sessions
          </p>
        </div>
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
          <p className="text-xs text-slate-500">Online Classes</p>
          <p className="text-2xl font-serif font-bold text-[#2B1B24] mt-1">
            {progress.byType.ONLINE.attended} / {progress.byType.ONLINE.totalSessions}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Target: ≥ 10 of 12</p>
        </div>
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
          <p className="text-xs text-slate-500">Practical Trainings</p>
          <p className="text-2xl font-serif font-bold text-[#2B1B24] mt-1">
            {progress.byType.PRACTICAL.attended} / {progress.byType.PRACTICAL.totalSessions}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Target: All 4</p>
        </div>
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
          <p className="text-xs text-slate-500">Medical Camp</p>
          <p className="text-2xl font-serif font-bold text-[#2B1B24] mt-1">
            {progress.byType.CAMP.attended} / {progress.byType.CAMP.totalSessions}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Target: ≥ 1 shift</p>
        </div>
      </div>

      {/* Eligibility Banner */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              progress.attendanceEligible
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-amber-50 text-amber-800 border-amber-200"
            }`}
          >
            {progress.attendanceEligible ? "Attendance Eligible" : "In Progress"}
          </span>
          <span className="text-xs text-slate-600">
            Final Quiz (≥ 60%) and skill checks are required before certificate issuance.
          </span>
        </div>
      </div>

      {/* Session-by-session table */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9FB] border-b border-[#E6D6DD] text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Session</th>
                <th className="px-4 py-3 font-semibold">Date &amp; Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2E6EB]">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    No active sessions recorded yet.
                  </td>
                </tr>
              ) : (
                history.map((h) => (
                  <tr key={h.scheduleId}>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#2B1B24]">
                        {h.type} #{h.classNumber}: {h.title}
                      </div>
                      <div className="text-xs text-slate-500">{h.sessionStatus}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                      {formatDateTimeDDMMYYYY(h.scheduledAt)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          h.attendanceStatus
                            ? ATT_BADGE[h.attendanceStatus]
                            : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        {h.attendanceStatus ?? "UNMARKED"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {h.remarks ?? "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
