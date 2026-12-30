/**
 * ফাইল: components/admin/AdminNoticesClient.tsx
 * বিবরণ: নোটিশ CRUD, scope টগল, পাবলিশ/আনপাবলিশ এবং soft-archive ক্লায়েন্ট কম্পোনেন্ট।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchDto } from "@/lib/batches/service";
import type { NoticePriority, NoticeScope } from "@/lib/notices/model";
import type { NoticeDto } from "@/lib/notices/service";
import { formatApiError } from "./formatApiError";
import { formatDateTimeDDMMYYYY } from "./dateFormat";

export default function AdminNoticesClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [notices, setNotices] = useState<NoticeDto[]>([]);
  const [includeArchived, setIncludeArchived] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // নতুন নোটিশ ফর্ম স্টেট
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [scope, setScope] = useState<NoticeScope>("ALL_STUDENTS");
  const [batchId, setBatchId] = useState("");
  const [priority, setPriority] = useState<NoticePriority>("NORMAL");
  const [isPublished, setIsPublished] = useState(false);

  const loadData = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const [noticesRes, batchesRes] = await Promise.all([
        fetch(`/api/admin/notices?includeArchived=${includeArchived ? "true" : "false"}`, {
          cache: "no-store",
          signal,
        }),
        fetch("/api/admin/batches?limit=100", { cache: "no-store", signal }),
      ]);
      const noticesData = await noticesRes.json();
      const batchesData = await batchesRes.json();
      if (signal?.aborted) return;
      if (!noticesRes.ok) {
        setError(formatApiError(noticesData, "Failed to load notices."));
        return;
      }
      setNotices(noticesData.items ?? []);
      setBatches(batchesRes.ok ? batchesData.items ?? [] : []);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setError("Network error while loading notices.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [includeArchived]);

  // ফিল্টার টগলে পুরোনো নোটিশ রিকোয়েস্ট বাতিল করতে AbortController
  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [loadData]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          scope,
          batchId: scope === "BATCH" ? batchId : null,
          priority,
          isPublished,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to create notice."));
        return;
      }
      setTitle("");
      setBody("");
      setScope("ALL_STUDENTS");
      setBatchId("");
      setPriority("NORMAL");
      setIsPublished(false);
      setStatusMsg("Notice saved.");
      await loadData();
    } catch {
      setError("Network error while creating notice.");
    } finally {
      setBusy(false);
    }
  };

  const handlePatch = async (id: string, patch: Record<string, unknown>, message: string) => {
    setBusy(true);
    setError(null);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/notices/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to update notice."));
        return;
      }
      setStatusMsg(message);
      await loadData();
    } catch {
      setError("Network error while updating notice.");
    } finally {
      setBusy(false);
    }
  };

  const batchLabel = (id: string | null) => {
    if (!id) return "All Students";
    const found = batches.find((b) => b.id === id);
    return found ? `${found.code} (${found.name})` : "Batch";
  };

  return (
    <div className="space-y-6">
      {error && (
        <div role="alert" className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}
      {statusMsg && (
        <div role="status" className="p-3 rounded-[10px] bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
          {statusMsg}
        </div>
      )}

      {/* নতুন নোটিশ ফর্ম */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-sm space-y-4"
      >
        <h2 className="text-lg font-serif font-bold text-[#2B1B24]">Create Notice</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Notice title"
            className="sm:col-span-2 px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as NoticePriority)}
            aria-label="Priority"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
          >
            <option value="NORMAL">NORMAL</option>
            <option value="IMPORTANT">IMPORTANT</option>
          </select>
          <select
            value={scope}
            onChange={(e) => {
              const next = e.target.value as NoticeScope;
              setScope(next);
              if (next === "ALL_STUDENTS") setBatchId("");
            }}
            aria-label="Audience scope"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
          >
            <option value="ALL_STUDENTS">All Students</option>
            <option value="BATCH">Specific Batch</option>
          </select>
          {scope === "BATCH" && (
            <select
              required
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              aria-label="Target batch"
              className="sm:col-span-2 px-3 py-2 rounded-[10px] border border-[#E6D6DD] bg-white text-sm"
            >
              <option value="">Select batch…</option>
              {batches
                .filter((b) => b.status !== "ARCHIVED")
                .map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.code} — {b.name}
                  </option>
                ))}
            </select>
          )}
        </div>
        <textarea
          required
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Plain text announcement (no HTML required)…"
          className="w-full px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-[#2B1B24]">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Publish immediately
          </label>
          <Button type="submit" size="sm" shape="rounded" disabled={busy}>
            Save Notice
          </Button>
        </div>
      </form>

      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#2B1B24]">
          Notices ({notices.length})
        </h2>
        <label className="inline-flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={includeArchived}
            onChange={(e) => setIncludeArchived(e.target.checked)}
          />
          Show archived
        </label>
      </div>

      {/* নোটিশ তালিকা */}
      <section className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading notices…</p>
        ) : notices.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No notices found.</p>
        ) : (
          <div className="divide-y divide-[#F2E6EB]">
            {notices.map((n) => (
              <article key={n.id} className="p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {n.priority === "IMPORTANT" && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          IMPORTANT
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF5F8] text-[#8E1245] border border-[#EBC7D6]">
                        {batchLabel(n.batchId)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          n.isArchived
                            ? "bg-rose-50 text-rose-800 border-rose-200"
                            : n.isPublished
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-slate-100 text-slate-700 border-slate-300"
                        }`}
                      >
                        {n.isArchived ? "ARCHIVED" : n.isPublished ? "PUBLISHED" : "DRAFT"}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#2B1B24]">{n.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    {!n.isArchived && (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          shape="rounded"
                          disabled={busy}
                          onClick={() =>
                            handlePatch(
                              n.id,
                              { isPublished: !n.isPublished },
                              n.isPublished ? "Notice unpublished." : "Notice published."
                            )
                          }
                        >
                          {n.isPublished ? "Unpublish" : "Publish"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          shape="rounded"
                          disabled={busy}
                          onClick={() =>
                            handlePatch(n.id, { isArchived: true }, "Notice archived.")
                          }
                        >
                          Archive
                        </Button>
                      </>
                    )}
                    {n.isArchived && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        shape="rounded"
                        disabled={busy}
                        onClick={() =>
                          handlePatch(n.id, { isArchived: false }, "Notice restored as draft.")
                        }
                      >
                        Restore
                      </Button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{n.body}</p>
                <p className="text-[11px] text-slate-500">
                  Created {formatDateTimeDDMMYYYY(n.createdAt)}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
