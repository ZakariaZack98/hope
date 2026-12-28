/**
 * ফাইল: components/admin/AdminAttendanceClient.tsx
 * বিবরণ: ব্যাচ ও সেশন বেছে নিয়ে স্টুডেন্ট রোস্টারের উপস্থিতি মার্ক ও বাল্ক সেভ করার ক্লায়েন্ট কম্পোনেন্ট।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchDto } from "@/lib/batches/service";
import type { ScheduleDto } from "@/lib/schedules/service";
import type { AttendanceStatus } from "@/lib/attendance/model";
import type { SessionAttendanceResult } from "@/lib/attendance/service";
import { formatApiError } from "./formatApiError";
import { formatDateTimeDDMMYYYY } from "./dateFormat";

const STATUS_OPTIONS: AttendanceStatus[] = ["PRESENT", "ABSENT", "LATE", "EXCUSED"];

const STATUS_STYLE: Record<AttendanceStatus, string> = {
  PRESENT: "bg-emerald-600 text-white border-emerald-600",
  ABSENT: "bg-rose-600 text-white border-rose-600",
  LATE: "bg-amber-500 text-white border-amber-500",
  EXCUSED: "bg-sky-600 text-white border-sky-600",
};

export default function AdminAttendanceClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [batchId, setBatchId] = useState("");
  const [schedules, setSchedules] = useState<ScheduleDto[]>([]);
  const [scheduleId, setScheduleId] = useState("");

  const [rosterData, setRosterData] = useState<SessionAttendanceResult | null>(null);
  const [marks, setMarks] = useState<Record<string, { status: AttendanceStatus; remarks: string }>>({});

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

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
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Network error while loading batches.");
      }
    })();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!batchId) {
      setSchedules([]);
      setScheduleId("");
      return;
    }
    const controller = new AbortController();
    (async () => {
      setError(null);
      setNotice(null);
      try {
        const res = await fetch(
          `/api/admin/schedules?batchId=${encodeURIComponent(batchId)}&limit=100`,
          { cache: "no-store", signal: controller.signal }
        );
        const data = await res.json();
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(formatApiError(data, "Failed to load schedules."));
          return;
        }
        const active: ScheduleDto[] = (data.items ?? []).filter(
          (s: ScheduleDto) => s.status !== "CANCELLED"
        );
        setSchedules(active);
        setScheduleId(active[0]?.id ?? "");
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Network error while loading schedules.");
      }
    })();
    return () => controller.abort();
  }, [batchId]);

  const loadRoster = useCallback(async (signal?: AbortSignal) => {
    if (!scheduleId) {
      setRosterData(null);
      setMarks({});
      return;
    }
    setLoading(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(
        `/api/admin/attendance?scheduleId=${encodeURIComponent(scheduleId)}`,
        { cache: "no-store", signal }
      );
      const data = await res.json();
      if (signal?.aborted) return;
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load attendance roster."));
        return;
      }
      setRosterData(data);
      const nextMarks: Record<string, { status: AttendanceStatus; remarks: string }> = {};
      for (const row of data.roster ?? []) {
        nextMarks[row.student.id] = {
          status: row.status ?? "PRESENT",
          remarks: row.remarks ?? "",
        };
      }
      setMarks(nextMarks);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Network error while loading attendance roster.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [scheduleId]);

  useEffect(() => {
    const controller = new AbortController();
    loadRoster(controller.signal);
    return () => controller.abort();
  }, [loadRoster]);

  const handleMarkAllPresent = () => {
    if (!rosterData) return;
    const next: Record<string, { status: AttendanceStatus; remarks: string }> = {};
    for (const row of rosterData.roster) {
      next[row.student.id] = {
        status: "PRESENT",
        remarks: marks[row.student.id]?.remarks ?? "",
      };
    }
    setMarks(next);
  };

  const handleSave = async () => {
    if (!rosterData || rosterData.roster.length === 0) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const payload = {
        scheduleId: rosterData.session.id,
        marks: rosterData.roster.map((row) => ({
          studentUserId: row.student.id,
          status: marks[row.student.id]?.status ?? "PRESENT",
          remarks: marks[row.student.id]?.remarks.trim() || null,
        })),
      };
      const res = await fetch("/api/admin/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to save attendance."));
        return;
      }
      setNotice(
        `Attendance saved for ${rosterData.roster.length} student(s) (new: ${data.upsertedCount}, updated: ${data.modifiedCount}).`
      );
      await loadRoster();
    } catch {
      setError("Network error while saving attendance.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div role="alert" className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="p-3 rounded-[10px] bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
          {notice}
        </div>
      )}

      {/* Selectors */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="space-y-1.5">
          <label htmlFor="attendance-batch" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Batch
          </label>
          <select
            id="attendance-batch"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-[10px] border border-[#E6D6DD] bg-white text-sm text-[#2B1B24]"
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

        <div className="space-y-1.5">
          <label htmlFor="attendance-session" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Session (non-cancelled)
          </label>
          <select
            id="attendance-session"
            value={scheduleId}
            onChange={(e) => setScheduleId(e.target.value)}
            disabled={schedules.length === 0}
            className="w-full px-3 py-2.5 rounded-[10px] border border-[#E6D6DD] bg-white text-sm text-[#2B1B24] disabled:opacity-60"
          >
            {schedules.length === 0 ? (
              <option value="">No active sessions for this batch</option>
            ) : (
              schedules.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.type} #{s.classNumber} · {s.title} · {formatDateTimeDDMMYYYY(s.scheduledAt)} ({s.status})
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Roster Table */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="px-5 py-4 border-b border-[#E6D6DD] bg-[#FFF9FB] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-serif font-bold text-[#2B1B24]">
              {rosterData
                ? `${rosterData.session.type} #${rosterData.session.classNumber}: ${rosterData.session.title}`
                : "Session Roster"}
            </h2>
            {rosterData && (
              <p className="text-xs text-slate-600">
                {formatDateTimeDDMMYYYY(rosterData.session.scheduledAt)} · Status: {rosterData.session.status}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              shape="rounded"
              disabled={!rosterData || rosterData.roster.length === 0 || saving}
              onClick={handleMarkAllPresent}
            >
              Mark All Present
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              shape="rounded"
              disabled={!rosterData || rosterData.roster.length === 0 || saving}
              onClick={handleSave}
            >
              {saving ? "Saving..." : "Save Attendance"}
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9FB]/60 border-b border-[#E6D6DD] text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Remarks (optional)</th>
                <th className="px-4 py-3 font-semibold">Last Saved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2E6EB]">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                    Loading roster...
                  </td>
                </tr>
              ) : !rosterData || rosterData.roster.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-slate-500">
                    No active students assigned to this batch or no session selected.
                  </td>
                </tr>
              ) : (
                rosterData.roster.map((row) => {
                  const current = marks[row.student.id] ?? { status: "PRESENT", remarks: "" };
                  return (
                    <tr key={row.student.id} className="hover:bg-[#FFF9FB]/50">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#2B1B24]">{row.student.fullName}</div>
                        <div className="text-xs text-slate-500">{row.student.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {STATUS_OPTIONS.map((opt) => {
                            const active = current.status === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setMarks((prev) => ({
                                    ...prev,
                                    [row.student.id]: { ...current, status: opt },
                                  }))
                                }
                                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                                  active
                                    ? STATUS_STYLE[opt]
                                    : "bg-white text-slate-700 border-[#E6D6DD] hover:border-[#8E1245]/50"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          maxLength={200}
                          value={current.remarks}
                          onChange={(e) =>
                            setMarks((prev) => ({
                              ...prev,
                              [row.student.id]: { ...current, remarks: e.target.value },
                            }))
                          }
                          placeholder="Optional note (max 200 chars)"
                          className="w-full min-w-[180px] px-3 py-1.5 rounded-[8px] border border-[#E6D6DD] text-xs text-[#2B1B24]"
                        />
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                        {row.markedAt ? formatDateTimeDDMMYYYY(row.markedAt) : "Not saved"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
