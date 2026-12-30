/**
 * ফাইল: components/admin/AdminBatchesClient.tsx
 * বিবরণ: ব্যাচ CRUD, ক্যাপাসিটি ব্যাজ (X / 15) এবং স্টুডেন্ট অ্যাসাইন/রিমুভ ক্লায়েন্ট কম্পোনেন্ট।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchStatus } from "@/lib/batches/model";
import type { BatchDetailDto, BatchDto, StudentSummaryDto } from "@/lib/batches/service";
import { formatApiError } from "./formatApiError";
import { DatePickerInput } from "@/components/enroll/StudentFormSections";
import { dmyToIsoDate, formatDateDDMMYYYY } from "./dateFormat";

const STATUS_BADGE: Record<BatchStatus, string> = {
  UPCOMING: "bg-sky-50 text-sky-800 border-sky-200",
  ACTIVE: "bg-emerald-50 text-emerald-800 border-emerald-200",
  COMPLETED: "bg-slate-100 text-slate-700 border-slate-300",
  ARCHIVED: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function AdminBatchesClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [statusFilter, setStatusFilter] = useState<"" | BatchStatus>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [selected, setSelected] = useState<BatchDetailDto | null>(null);
  const [studentsPicker, setStudentsPicker] = useState<StudentSummaryDto[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // নতুন ব্যাচ ফর্ম স্টেট
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("15");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [newStatus, setNewStatus] = useState<"UPCOMING" | "ACTIVE">("UPCOMING");

  const loadBatches = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({ limit: "100" });
      if (statusFilter) qs.set("status", statusFilter);
      const res = await fetch(`/api/admin/batches?${qs.toString()}`, {
        cache: "no-store",
        signal,
      });
      const data = await res.json();
      if (signal?.aborted) return;
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load batches."));
        return;
      }
      setBatches(data.items ?? []);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setError("Network error while loading batches.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [statusFilter]);

  const loadBatchDetail = useCallback(async (batchId: string) => {
    try {
      const [detailRes, pickerRes] = await Promise.all([
        fetch(`/api/admin/batches/${batchId}`, { cache: "no-store" }),
        fetch("/api/admin/students?limit=100", { cache: "no-store" }),
      ]);
      const detail = await detailRes.json();
      const picker = await pickerRes.json();
      if (!detailRes.ok) {
        setError(formatApiError(detail, "Failed to load batch detail."));
        return;
      }
      setSelected(detail);
      setStudentsPicker(pickerRes.ok ? picker.items ?? [] : []);
      setSelectedStudentId("");
    } catch {
      setError("Network error while loading batch roster.");
    }
  }, []);

  // স্ট্যাটাস ফিল্টার পরিবর্তনে রেস কন্ডিশন এড়াতে AbortController
  useEffect(() => {
    const controller = new AbortController();
    loadBatches(controller.signal);
    return () => controller.abort();
  }, [loadBatches]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setActionMsg(null);
    const startIso = dmyToIsoDate(startDate);
    const endIso = dmyToIsoDate(endDate);
    if (!startIso || !endIso) {
      setError("Please enter valid Start Date and End Date in DD/MM/YYYY format.");
      setBusy(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          name: name.trim(),
          maxCapacity: Number(maxCapacity),
          startDate: startIso,
          endDate: endIso,
          status: newStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to create batch."));
        return;
      }
      setCode("");
      setName("");
      setMaxCapacity("15");
      setStartDate("");
      setEndDate("");
      setActionMsg(`Created batch ${data.code}.`);
      await loadBatches();
    } catch {
      setError("Network error while creating batch.");
    } finally {
      setBusy(false);
    }
  };

  const handleStatusChange = async (batchId: string, status: BatchStatus) => {
    setBusy(true);
    setError(null);
    setActionMsg(null);
    try {
      const res = await fetch(`/api/admin/batches/${batchId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to update batch."));
        return;
      }
      setActionMsg(`Batch ${data.code} updated to ${data.status}.`);
      await loadBatches();
      if (selected?.id === batchId) {
        await loadBatchDetail(batchId);
      }
    } catch {
      setError("Network error while updating batch.");
    } finally {
      setBusy(false);
    }
  };

  const handleAssign = async () => {
    if (!selected || !selectedStudentId) return;
    setBusy(true);
    setError(null);
    setActionMsg(null);
    try {
      const res = await fetch(`/api/admin/batches/${selected.id}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentUserId: selectedStudentId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not assign student."));
        return;
      }
      setActionMsg(
        data.alreadyAssigned
          ? "Student is already in this batch."
          : `Assigned ${data.student.fullName} to ${data.batch.code}.`
      );
      await Promise.all([loadBatches(), loadBatchDetail(selected.id)]);
    } catch {
      setError("Network error while assigning student.");
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (studentId: string) => {
    if (!selected) return;
    setBusy(true);
    setError(null);
    setActionMsg(null);
    try {
      const res = await fetch(`/api/admin/batches/${selected.id}/students/${studentId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not remove student."));
        return;
      }
      setActionMsg("Student removed from batch and seat released.");
      await Promise.all([loadBatches(), loadBatchDetail(selected.id)]);
    } catch {
      setError("Network error while removing student.");
    } finally {
      setBusy(false);
    }
  };

  const availableStudents = studentsPicker.filter((s) => s.batchId !== selected?.id);

  return (
    <div className="space-y-6">
      {error && (
        <div role="alert" className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}
      {actionMsg && (
        <div role="status" className="p-3 rounded-[10px] bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
          {actionMsg}
        </div>
      )}

      {/* নতুন ব্যাচ তৈরি ফর্ম */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-sm space-y-4"
      >
        <h2 className="text-lg font-serif font-bold text-[#2B1B24]">Create Batch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Code (e.g. HOPE-2026-B01)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <input
            type="text"
            required
            placeholder="Batch Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <input
            type="number"
            min={1}
            max={15}
            required
            value={maxCapacity}
            onChange={(e) => setMaxCapacity(e.target.value)}
            aria-label="Max capacity (1-15)"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
          />
          <div>
            <DatePickerInput
              value={startDate}
              onChange={setStartDate}
              placeholder="Start: DD/MM/YYYY"
            />
          </div>
          <div>
            <DatePickerInput
              value={endDate}
              onChange={setEndDate}
              placeholder="End: DD/MM/YYYY"
            />
          </div>
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as "UPCOMING" | "ACTIVE")}
            aria-label="Initial batch status"
            className="px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm bg-white"
          >
            <option value="UPCOMING">UPCOMING</option>
            <option value="ACTIVE">ACTIVE</option>
          </select>
        </div>
        <Button type="submit" size="sm" shape="rounded" disabled={busy}>
          Create Batch
        </Button>
      </form>

      {/* স্ট্যাটাস ফিল্টার */}
      <div className="flex flex-wrap gap-2">
        {(["", "UPCOMING", "ACTIVE", "COMPLETED", "ARCHIVED"] as const).map((st) => (
          <button
            key={st || "ALL"}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              statusFilter === st
                ? "bg-[#2B1B24] text-white border-[#2B1B24]"
                : "bg-white text-slate-700 border-[#E6D6DD] hover:bg-[#FFF5F8]"
            }`}
          >
            {st || "All"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ব্যাচ তালিকা */}
        <section className="lg:col-span-2 bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <p className="p-6 text-sm text-slate-500">Loading batches…</p>
          ) : batches.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No batches found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FFF5F8] text-xs uppercase tracking-wider text-[#2B1B24]/70 border-b border-[#E6D6DD]">
                  <tr>
                    <th className="px-4 py-3">Batch</th>
                    <th className="px-4 py-3">Dates</th>
                    <th className="px-4 py-3">Seats</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2E6EB]">
                  {batches.map((b) => (
                    <tr key={b.id} className={selected?.id === b.id ? "bg-[#FFF9FB]" : ""}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#2B1B24]">{b.code}</p>
                        <p className="text-xs text-slate-600">{b.name}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        {formatDateDDMMYYYY(b.startDate)} → {formatDateDDMMYYYY(b.endDate)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                            b.studentCount >= b.maxCapacity
                              ? "bg-rose-50 text-rose-800 border-rose-200"
                              : "bg-emerald-50 text-emerald-800 border-emerald-200"
                          }`}
                        >
                          {b.studentCount} / {b.maxCapacity}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${STATUS_BADGE[b.status]}`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          shape="rounded"
                          onClick={() => loadBatchDetail(b.id)}
                        >
                          Roster
                        </Button>
                        {b.status !== "ARCHIVED" && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            shape="rounded"
                            disabled={busy}
                            onClick={() => handleStatusChange(b.id, "ARCHIVED")}
                          >
                            Archive
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* নির্বাচিত ব্যাচের রোস্টার ও স্টুডেন্ট অ্যাসাইন */}
        <aside className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-sm space-y-4">
          {!selected ? (
            <p className="text-sm text-slate-500">Select a batch to view its roster and assign students.</p>
          ) : (
            <>
              <div className="space-y-1 border-b border-[#F2E6EB] pb-3">
                <h2 className="text-lg font-serif font-bold text-[#2B1B24]">{selected.code}</h2>
                <p className="text-xs text-slate-600">{selected.name}</p>
                <p className="text-xs font-semibold text-[#8E1245]">
                  Seats: {selected.studentCount} / {selected.maxCapacity}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {(["UPCOMING", "ACTIVE", "COMPLETED", "ARCHIVED"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={busy || selected.status === st}
                      onClick={() => handleStatusChange(selected.id, st)}
                      className="px-2 py-1 rounded text-[11px] font-semibold border border-[#E6D6DD] disabled:opacity-40 hover:bg-[#FFF5F8]"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {(selected.status === "UPCOMING" || selected.status === "ACTIVE") && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#2B1B24]">
                    Assign Student
                  </label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-xs bg-white"
                  >
                    <option value="">Choose an active student…</option>
                    {availableStudents.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.email}){s.batchId ? " — move batch" : ""}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    size="sm"
                    shape="rounded"
                    className="w-full"
                    disabled={busy || !selectedStudentId || selected.studentCount >= selected.maxCapacity}
                    onClick={handleAssign}
                  >
                    {selected.studentCount >= selected.maxCapacity ? "Batch Full (15/15)" : "Assign to Batch"}
                  </Button>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Assigned Students ({selected.students.length})
                </h3>
                {selected.students.length === 0 ? (
                  <p className="text-xs text-slate-500">No active students assigned yet.</p>
                ) : (
                  <ul className="divide-y divide-[#F2E6EB]">
                    {selected.students.map((st) => (
                      <li key={st.id} className="py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#2B1B24] truncate">{st.fullName}</p>
                          <p className="text-[11px] text-slate-500 truncate">{st.email}</p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleRemove(st.id)}
                          className="text-xs font-semibold text-rose-700 hover:underline shrink-0 disabled:opacity-40"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
