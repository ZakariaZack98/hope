/**
 * ফাইল: components/student/StudentSchedulesClient.tsx
 * বিবরণ: স্টুডেন্টের ব্যাচের শিডিউল তালিকা (Upcoming বনাম Past/Cancelled) ও নিরাপদ Join/Passcode কন্ট্রোল।
 */
"use client";

import React, { useEffect, useState } from "react";
import type { StudentBatchSummaryDto, StudentScheduleDto } from "@/lib/student/service";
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

export default function StudentSchedulesClient() {
  const [batch, setBatch] = useState<StudentBatchSummaryDto | null>(null);
  const [items, setItems] = useState<StudentScheduleDto[]>([]);
  const [tab, setTab] = useState<"UPCOMING" | "PAST">("UPCOMING");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/student/schedules", {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load schedules."));
          return;
        }
        setBatch(body.batch ?? null);
        setItems(body.items ?? []);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading schedules.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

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
    return <p className="text-sm text-slate-500 py-10 text-center">Loading schedules...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }
  if (!batch) {
    return (
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 text-center text-sm text-slate-600">
        Batch assignment pending. Once assigned, your class schedule will appear here.
      </div>
    );
  }

  const nowMs = Date.now();
  const filtered = items.filter((s) => {
    const isUpcoming =
      s.status === "SCHEDULED" && Date.parse(s.scheduledAt) >= nowMs - 60 * 60 * 1000;
    return tab === "UPCOMING" ? isUpcoming : !isUpcoming;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("UPCOMING")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              tab === "UPCOMING"
                ? "bg-[#8E1245] text-white border-[#8E1245]"
                : "bg-white text-[#2B1B24] border-[#E6D6DD]"
            }`}
          >
            Upcoming
          </button>
          <button
            type="button"
            onClick={() => setTab("PAST")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              tab === "PAST"
                ? "bg-[#8E1245] text-white border-[#8E1245]"
                : "bg-white text-[#2B1B24] border-[#E6D6DD]"
            }`}
          >
            Past / Cancelled
          </button>
        </div>
        <span className="text-xs font-semibold text-[#8E1245]">
          {batch.code} — {batch.name}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 text-center text-sm text-slate-600">
          No {tab === "UPCOMING" ? "upcoming" : "past or cancelled"} sessions found.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((s) => {
            const safeUrl =
              s.type === "ONLINE" &&
              s.status !== "CANCELLED" &&
              s.meetingUrl &&
              isSafeMeetingHref(s.meetingUrl)
                ? s.meetingUrl
                : null;
            const revealed = Boolean(revealedIds[s.id]);

            return (
              <article
                key={s.id}
                className="bg-white border border-[#E6D6DD] rounded-2xl p-5 space-y-3 shadow-[0_4px_20px_rgba(42,27,36,0.03)]"
              >
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2F6] text-[#8E1245] border border-[#E5B8C8]">
                    {s.type} #{s.classNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border ${
                      s.status === "CANCELLED"
                        ? "bg-rose-50 text-rose-800 border-rose-200"
                        : s.status === "COMPLETED"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-sky-50 text-sky-800 border-sky-200"
                    }`}
                  >
                    {s.status}
                  </span>
                  <span className="text-slate-500">
                    {formatDateTimeDDMMYYYY(s.scheduledAt)} · {s.durationMinutes} min
                  </span>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-[#2B1B24] text-lg">{s.title}</h3>
                  <p className="text-xs text-slate-600">Instructor: {s.instructorName}</p>
                </div>

                {safeUrl && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-[10px] bg-[#8E1245] hover:bg-[#760E39] text-white text-xs font-semibold transition-colors"
                    >
                      Join {s.meetingPlatform === "ZOOM" ? "Zoom" : "Google Meet"}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(`u-${s.id}`, safeUrl)}
                      className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-xs font-semibold text-[#2B1B24] hover:border-[#8E1245]"
                    >
                      {copiedKey === `u-${s.id}` ? "Copied!" : "Copy Link"}
                    </button>
                  </div>
                )}

                {s.type === "ONLINE" && safeUrl && s.meetingPasscode && (
                  <div className="flex flex-wrap items-center gap-2 text-xs bg-[#FFF9FB] border border-[#E6D6DD] rounded-lg px-3 py-2 w-fit">
                    <span className="text-slate-600">Passcode:</span>
                    <span className="font-mono font-semibold text-[#2B1B24]">
                      {revealed ? s.meetingPasscode : "••••••"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [s.id]: !prev[s.id] }))
                      }
                      className="text-[#8E1245] font-semibold hover:underline"
                    >
                      {revealed ? "Hide" : "Show"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(`p-${s.id}`, s.meetingPasscode!)}
                      className="text-[#8E1245] font-semibold hover:underline"
                    >
                      {copiedKey === `p-${s.id}` ? "Copied!" : "Copy"}
                    </button>
                  </div>
                )}

                {s.type !== "ONLINE" && s.venue && (
                  <p className="text-xs text-slate-700 bg-[#FFF9FB] border border-[#E6D6DD] rounded-lg px-3 py-2">
                    Venue: {s.venue}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
