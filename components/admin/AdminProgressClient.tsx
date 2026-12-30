/**
 * ফাইল: components/admin/AdminProgressClient.tsx
 * বিবরণ: ব্যাচ প্রগ্রেস সামারি কার্ড, স্টুডেন্ট টেবিল এবং সেশনভিত্তিক ইতিহাস মডাল।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchDto } from "@/lib/batches/service";
import type {
  BatchProgressOverview,
  StudentProgressDetail,
} from "@/lib/attendance/service";
import { formatApiError } from "./formatApiError";
import { formatDateTimeDDMMYYYY } from "./dateFormat";

const ATT_BADGE: Record<string, string> = {
  PRESENT: "bg-emerald-50 text-emerald-800 border-emerald-200",
  LATE: "bg-amber-50 text-amber-800 border-amber-200",
  EXCUSED: "bg-sky-50 text-sky-800 border-sky-200",
  ABSENT: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function AdminProgressClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [batchId, setBatchId] = useState("");
  const [overview, setOverview] = useState<BatchProgressOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [detail, setDetail] = useState<StudentProgressDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/admin/batches?limit=100", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await res.json();
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(formatApiError(data, "Failed to load batches."));
          return;
        }
        const items: BatchDto[] = data.items ?? [];
        setBatches(items);
        if (items[0]?.id) setBatchId(items[0].id);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading batches.");
      }
    })();
    return () => controller.abort();
  }, []);

  const loadOverview = useCallback(async (signal?: AbortSignal) => {
    if (!batchId) {
      setOverview(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/progress?batchId=${encodeURIComponent(batchId)}`, {
        cache: "no-store",
        signal,
      });
      const data = await res.json();
      if (signal?.aborted) return;
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load batch progress."));
        return;
      }
      setOverview(data);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setError("Network error while loading batch progress.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [batchId]);

  // ব্যাচ পরিবর্তনে পুরোনো প্রগ্রেস রিকোয়েস্ট বাতিল করতে AbortController
  useEffect(() => {
    const controller = new AbortController();
    loadOverview(controller.signal);
    return () => controller.abort();
  }, [loadOverview]);

  const openStudentDetail = async (studentId: string) => {
    setDetailLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/progress/${encodeURIComponent(studentId)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load student history."));
        return;
      }
      setDetail(data);
    } catch {
      setError("Network error while loading student history.");
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div role="alert" className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}

      {/* Batch Selector */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <label htmlFor="progress-batch" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Select Batch
        </label>
        <select
          id="progress-batch"
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
          className="w-full max-w-md px-3 py-2.5 rounded-[10px] border border-[#E6D6DD] bg-white text-sm text-[#2B1B24]"
        >
          {batches.length === 0 ? (
            <option value="">No batches available</option>
          ) : (
            batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.code} — {b.name} ({b.studentCount}/{b.maxCapacity})
              </option>
            ))
          )}
        </select>
      </div>

      {/* Summary Cards */}
      {overview && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
            <p className="text-xs text-slate-500">Active Students</p>
            <p className="text-2xl font-serif font-bold text-[#2B1B24] mt-1">
              {overview.totals.totalStudents} / {overview.batch.maxCapacity}
            </p>
          </div>
          <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
            <p className="text-xs text-slate-500">Active Sessions</p>
            <p className="text-2xl font-serif font-bold text-[#2B1B24] mt-1">
              {overview.totals.activeSessions}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              O:{overview.totals.onlineSessions} · P:{overview.totals.practicalSessions} · C:{overview.totals.campSessions}
            </p>
          </div>
          <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
            <p className="text-xs text-slate-500">Average Attendance</p>
            <p className="text-2xl font-serif font-bold text-[#8E1245] mt-1">
              {overview.totals.averageAttendancePercent}%
            </p>
          </div>
          <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4">
            <p className="text-xs text-slate-500">Attendance Eligible</p>
            <p className="text-2xl font-serif font-bold text-emerald-700 mt-1">
              {overview.totals.attendanceEligibleCount}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Quiz (≥60%) pending Phase 5/6</p>
          </div>
        </div>
      )}

      {/* Per-student Table */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9FB] border-b border-[#E6D6DD] text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Online</th>
                <th className="px-4 py-3 font-semibold">Practical</th>
                <th className="px-4 py-3 font-semibold">Camp</th>
                <th className="px-4 py-3 font-semibold">Attendance %</th>
                <th className="px-4 py-3 font-semibold">Eligibility</th>
                <th className="px-4 py-3 font-semibold text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2E6EB]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Loading progress...
                  </td>
                </tr>
              ) : !overview || overview.students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    No active students in this batch.
                  </td>
                </tr>
              ) : (
                overview.students.map(({ student, progress }) => (
                  <tr key={student.id} className="hover:bg-[#FFF9FB]/60">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#2B1B24]">{student.fullName}</div>
                      <div className="text-xs text-slate-500">{student.email}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {progress.byType.ONLINE.attended} / {progress.byType.ONLINE.totalSessions}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {progress.byType.PRACTICAL.attended} / {progress.byType.PRACTICAL.totalSessions}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {progress.byType.CAMP.attended} / {progress.byType.CAMP.totalSessions}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#2B1B24]">
                      {progress.overall.attendancePercent}%
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          progress.attendanceEligible
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {progress.attendanceEligible ? "Attendance Met" : "In Progress"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        type="button"
                        variant="outline-burgundy"
                        size="sm"
                        shape="rounded"
                        onClick={() => openStudentDetail(student.id)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Session History Modal */}
      {(detailLoading || detail) && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            {detailLoading || !detail ? (
              <p className="text-sm text-slate-500 text-center py-8">Loading history...</p>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[#E6D6DD] pb-3">
                  <div>
                    <h2 className="text-xl font-serif font-bold text-[#2B1B24]">
                      {detail.student.fullName}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {detail.student.email}
                      {detail.batch ? ` · ${detail.batch.code}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetail(null)}
                    className="text-slate-500 hover:text-[#2B1B24] text-lg px-2"
                    aria-label="Close modal"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2">
                    <div className="font-bold text-emerald-800">{detail.progress.overall.present}</div>
                    <div className="text-emerald-700">Present</div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                    <div className="font-bold text-amber-800">{detail.progress.overall.late}</div>
                    <div className="text-amber-700">Late</div>
                  </div>
                  <div className="bg-sky-50 border border-sky-200 rounded-lg p-2">
                    <div className="font-bold text-sky-800">{detail.progress.overall.excused}</div>
                    <div className="text-sky-700">Excused</div>
                  </div>
                  <div className="bg-rose-50 border border-rose-200 rounded-lg p-2">
                    <div className="font-bold text-rose-800">{detail.progress.overall.absent}</div>
                    <div className="text-rose-700">Absent</div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2">
                    <div className="font-bold text-slate-800">{detail.progress.overall.unmarked}</div>
                    <div className="text-slate-600">Unmarked</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {detail.history.length === 0 ? (
                    <p className="text-sm text-slate-500 text-center py-4">No active sessions yet.</p>
                  ) : (
                    detail.history.map((h) => (
                      <div
                        key={h.scheduleId}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-[#E6D6DD] rounded-xl px-4 py-3 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-[#2B1B24]">
                            {h.type} #{h.classNumber}: {h.title}
                          </div>
                          <div className="text-slate-500">
                            {formatDateTimeDDMMYYYY(h.scheduledAt)} · {h.sessionStatus}
                          </div>
                          {h.remarks && (
                            <div className="text-slate-700 mt-1">Note: {h.remarks}</div>
                          )}
                        </div>
                        <span
                          className={`inline-block self-start sm:self-center px-2.5 py-0.5 rounded-full font-semibold border ${
                            h.attendanceStatus
                              ? ATT_BADGE[h.attendanceStatus]
                              : "bg-slate-50 text-slate-600 border-slate-200"
                          }`}
                        >
                          {h.attendanceStatus ?? "UNMARKED"}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
