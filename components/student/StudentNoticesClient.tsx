/**
 * ফাইল: components/student/StudentNoticesClient.tsx
 * বিবরণ: প্রকাশিত ও নন-আর্কাইভড স্টুডেন্ট নোটিশ ফিড (প্লেইন-টেক্সট রেন্ডারিং)।
 */
"use client";

import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { StudentNoticeDto } from "@/lib/student/service";
import { formatApiError } from "@/components/admin/formatApiError";
import { formatDateTimeDDMMYYYY } from "@/components/admin/dateFormat";

export default function StudentNoticesClient() {
  const [items, setItems] = useState<StudentNoticeDto[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/student/notices?page=${page}&limit=10`, {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load notices."));
          return;
        }
        setItems(body.items ?? []);
        setTotalPages(body.totalPages ?? 1);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading notices.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [page]);

  if (loading) {
    return <p className="text-sm text-slate-500 py-10 text-center">Loading notices...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 text-center text-sm text-slate-600">
          No published notices right now.
        </div>
      ) : (
        items.map((n) => (
          <article
            key={n.id}
            className={`rounded-2xl p-5 border shadow-[0_4px_20px_rgba(42,27,36,0.03)] space-y-2 ${
              n.priority === "IMPORTANT"
                ? "bg-rose-50/70 border-rose-200"
                : "bg-white border-[#E6D6DD]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {n.priority === "IMPORTANT" && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#8E1245] text-white">
                    IMPORTANT
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF9FB] text-slate-700 border border-[#E6D6DD]">
                  {n.scope === "ALL_STUDENTS" ? "All Students" : "Your Batch"}
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {formatDateTimeDDMMYYYY(n.publishedAt ?? n.createdAt)}
              </span>
            </div>
            <h2 className="text-lg font-serif font-bold text-[#2B1B24]">{n.title}</h2>
            <p className="text-sm text-slate-700 whitespace-pre-wrap">{n.body}</p>
          </article>
        ))
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 text-xs text-slate-600">
          <span>
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              shape="rounded"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              shape="rounded"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
