/**
 * ফাইল: components/admin/AdminSchedulesClient.tsx
 * বিবরণ: ব্যাচভিত্তিক ক্লাস শিডিউল CRUD, ক্যানসেল ও Zoom/Meet পাসকোড শো/হাইড + কপি UI।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchDto } from "@/lib/batches/service";
import type { MeetingPlatform, ScheduleStatus, ScheduleType } from "@/lib/schedules/model";
import type { ScheduleDto } from "@/lib/schedules/service";
import { formatApiError } from "./formatApiError";
import { DatePickerInput } from "@/components/enroll/StudentFormSections";
import { dmyToIsoDate, formatDateTimeDDMMYYYY } from "./dateFormat";

const STATUS_BADGE: Record<ScheduleStatus, string> = {
  SCHEDULED: "bg-sky-50 text-sky-800 border-sky-200",
  COMPLETED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  CANCELLED: "bg-rose-50 text-rose-800 border-rose-200",
};

/** লিংক রেন্ডার ও কপির আগে ক্লায়েন্ট-সাইডে https:, পোর্ট, userinfo ও Zoom/Meet হোস্ট যাচাই */
function isSafeMeetingHref(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.port !== "" || parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    return host === "zoom.us" || host.endsWith(".zoom.us") || host === "meet.google.com";
  } catch {
    return false;
  }
}

export default function AdminSchedulesClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [batchId, setBatchId] = useState("");
  const [schedules, setSchedules] = useState<ScheduleDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // পাসকোড ভিজিবিলিটি ও কপি স্টেট
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // নতুন শিডিউল ফর্ম স্টেট
  const [type, setType] = useState<ScheduleType>("ONLINE");
  const [classNumber, setClassNumber] = useState("1");
  const [title, setTitle] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [durationMinutes, setDurationMinutes] = useState("45");
  const [meetingPlatform, setMeetingPlatform] = useState<MeetingPlatform>("ZOOM");
  const [meetingUrl, setMeetingUrl] = useState("");
  const [meetingPasscode, setMeetingPasscode] = useState("");
  const [venue, setVenue] = useState("");
  const [instructorName, setInstructorName] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/batches?limit=100", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && Array.isArray(data.items)) {
          setBatches(data.items);
          if (data.items[0]?.id) setBatchId(data.items[0].id);
        }
      } catch {
        setError("Failed to load batches.");
      }
    })();
  }, []);

  const loadSchedules = useCallback(async () => {
    if (!batchId) {
      setSchedules([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/schedules?batchId=${encodeURIComponent(batchId)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load schedules."));
        return;
      }
      setSchedules(data.items ?? []);
    } catch {
      setError("Network error while loading schedules.");
    } finally {
      setLoading(false);
    }
  }, [batchId]);

  useEffect(() => {
    loadSchedules();
  }, [loadSchedules]);

  const handleTypeChange = (next: ScheduleType) => {
    setType(next);
    if (next === "ONLINE") {
      setMeetingPlatform("ZOOM");
      setDurationMinutes("45");
    } else {
      setMeetingPlatform("IN_PERSON");
      setMeetingUrl("");
      setMeetingPasscode("");
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchId) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    const isoDay = dmyToIsoDate(scheduledDate);
    if (!isoDay || !scheduledTime) {
      setError("Please enter a valid date (DD/MM/YYYY) and time.");
      setBusy(false);
      return;
    }

    try {
      const isoDate = new Date(`${isoDay}T${scheduledTime}:00`).toISOString();
      const payload = {
        batchId,
        classNumber: Number(classNumber),
        type,
        title: title.trim(),
        scheduledAt: isoDate,
        durationMinutes: Number(durationMinutes),
        meetingPlatform,
        meetingUrl: type === "ONLINE" ? meetingUrl.trim() : null,
        meetingPasscode: type === "ONLINE" ? meetingPasscode.trim() || null : null,
        venue: type === "ONLINE" ? null : venue.trim(),
        instructorName: instructorName.trim(),
      };
      const res = await fetch("/api/admin/schedules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to create schedule."));
        return;
      }
      setTitle("");
      setScheduledDate("");
      setScheduledTime("10:00");
      setMeetingUrl("");
      setMeetingPasscode("");
      setVenue("");
      setInstructorName("");
      setNotice("Schedule added.");
      await loadSchedules();
    } catch {
      setError("Check the date/time and try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: ScheduleStatus) => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/schedules/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to update schedule."));
        return;
      }
      setNotice(`Schedule marked ${status}.`);
      await loadSchedules();
    } catch {
      setError("Network error while updating schedule.");
    } finally {
      setBusy(false);
    }
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      setError("Clipboard copy failed.");
    }
  };

  const selectedBatch = batches.find((b) => b.id === batchId) ?? null;
  const canAddSession =
    selectedBatch !== null &&
    (selectedBatch.status === "UPCOMING" || selectedBatch.status === "ACTIVE");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="schedule-batch-select" className="text-sm font-semibold text-[#2B1B24]">
          Batch:
        </label>
        <select
          id="schedule-batch-select"
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
          className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
        >
          {batches.length === 0 && <option value="">No batches available</option>}
          {batches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.code} — {b.name} ({b.studentCount}/{b.maxCapacity})
            </option>
          ))}
        </select>
      </div>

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

      {/* নতুন শিডিউল ফর্ম */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-sm space-y-4"
      >
        <h2 className="text-lg font-serif font-bold text-[#2B1B24]">Add Session</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <select
            value={type}
            onChange={(e) => handleTypeChange(e.target.value as ScheduleType)}
            aria-label="Session type"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
          >
            <option value="ONLINE">ONLINE (Classes 1–12)</option>
            <option value="PRACTICAL">PRACTICAL (1–4, groups of 5)</option>
            <option value="CAMP">CAMP (Medical Camp)</option>
          </select>
          <input
            type="number"
            min={1}
            max={type === "ONLINE" ? 12 : type === "PRACTICAL" ? 4 : 50}
            required
            value={classNumber}
            onChange={(e) => setClassNumber(e.target.value)}
            aria-label="Class number"
            placeholder="Class #"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Session title"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <div className="flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <DatePickerInput
                value={scheduledDate}
                onChange={setScheduledDate}
                placeholder="DD/MM/YYYY"
              />
            </div>
            <input
              type="time"
              required
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              aria-label="Scheduled time"
              className="px-3 py-2.5 rounded-[10px] border border-[#E6D6DD] text-sm bg-white"
            />
          </div>
          <input
            type="number"
            min={10}
            max={720}
            required
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            aria-label="Duration in minutes"
            placeholder="Minutes"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <input
            type="text"
            required
            value={instructorName}
            onChange={(e) => setInstructorName(e.target.value)}
            placeholder="Doctor / Supervisor name"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />

          {type === "ONLINE" ? (
            <>
              <select
                value={meetingPlatform}
                onChange={(e) => setMeetingPlatform(e.target.value as MeetingPlatform)}
                aria-label="Meeting platform"
                className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
              >
                <option value="ZOOM">ZOOM</option>
                <option value="GOOGLE_MEET">GOOGLE_MEET</option>
              </select>
              <input
                type="url"
                required
                value={meetingUrl}
                onChange={(e) => setMeetingUrl(e.target.value)}
                placeholder="https://zoom.us/... or https://meet.google.com/..."
                className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
              />
              <input
                type="text"
                value={meetingPasscode}
                onChange={(e) => setMeetingPasscode(e.target.value)}
                placeholder="Passcode (optional)"
                className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
              />
            </>
          ) : (
            <input
              type="text"
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Venue address"
              className="sm:col-span-2 lg:col-span-3 px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
            />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="sm" shape="rounded" disabled={busy || !canAddSession}>
            Add Session
          </Button>
          {selectedBatch && !canAddSession && (
            <span className="text-xs text-slate-500">
              Sessions can only be added to UPCOMING or ACTIVE batches.
            </span>
          )}
        </div>
      </form>

      {/* শিডিউল তালিকা */}
      <section className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading schedules…</p>
        ) : schedules.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No sessions scheduled for this batch yet.</p>
        ) : (
          <div className="divide-y divide-[#F2E6EB]">
            {schedules.map((s) => {
              const isRevealed = Boolean(revealedIds[s.id]);
              return (
                <article key={s.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase text-[#8E1245]">
                        {s.type} #{s.classNumber}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[s.status]}`}>
                        {s.status}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#2B1B24]">{s.title}</h3>
                    <p className="text-xs text-slate-600">
                      {formatDateTimeDDMMYYYY(s.scheduledAt)} · {s.durationMinutes} min · {s.instructorName}
                    </p>
                    {s.type === "ONLINE" && s.meetingUrl && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                        <span className="font-medium text-slate-700">{s.meetingPlatform}:</span>
                        {isSafeMeetingHref(s.meetingUrl) ? (
                          <>
                            <a
                              href={s.meetingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8E1245] underline break-all"
                            >
                              Open Link
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopy(`url-${s.id}`, s.meetingUrl!)}
                              className="px-2 py-0.5 rounded border border-[#E6D6DD] hover:bg-[#FFF5F8]"
                            >
                              {copiedKey === `url-${s.id}` ? "Copied" : "Copy Link"}
                            </button>
                          </>
                        ) : (
                          <span className="text-rose-700">Invalid URL</span>
                        )}
                        {s.meetingPasscode && (
                          <>
                            <span className="font-mono text-slate-700">
                              Passcode: {isRevealed ? s.meetingPasscode : "••••••"}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedIds((prev) => ({ ...prev, [s.id]: !prev[s.id] }))
                              }
                              className="px-2 py-0.5 rounded border border-[#E6D6DD] hover:bg-[#FFF5F8]"
                            >
                              {isRevealed ? "Hide" : "Show"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(`pw-${s.id}`, s.meetingPasscode!)}
                              className="px-2 py-0.5 rounded border border-[#E6D6DD] hover:bg-[#FFF5F8]"
                            >
                              {copiedKey === `pw-${s.id}` ? "Copied" : "Copy"}
                            </button>
                          </>
                        )}
                      </div>
                    )}
                    {s.type !== "ONLINE" && s.venue && (
                      <p className="text-xs text-slate-600">Venue: {s.venue}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    {s.status === "SCHEDULED" && (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          shape="rounded"
                          disabled={busy}
                          onClick={() => handleStatusUpdate(s.id, "COMPLETED")}
                        >
                          Complete
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          shape="rounded"
                          disabled={busy}
                          onClick={() => handleStatusUpdate(s.id, "CANCELLED")}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
