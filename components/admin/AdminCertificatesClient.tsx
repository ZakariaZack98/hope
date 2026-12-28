/**
 * ফাইল: components/admin/AdminCertificatesClient.tsx
 * বিবরণ: ব্যাচভিত্তিক যোগ্যতা যাচাই, সার্টিফিকেট ইস্যু, সফট-রিভোক ও ভেরিফিকেশন লিংক কপি UI।
 */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { BatchDto } from "@/lib/batches/service";
import type { BatchProgressOverview } from "@/lib/attendance/service";
import type { AdminCertificateDto } from "@/lib/certificates/service";
import { formatApiError } from "./formatApiError";
import { formatDateTimeDDMMYYYY } from "./dateFormat";

export default function AdminCertificatesClient() {
  const [batches, setBatches] = useState<BatchDto[]>([]);
  const [batchId, setBatchId] = useState("");
  const [progress, setProgress] = useState<BatchProgressOverview | null>(null);
  const [certs, setCerts] = useState<AdminCertificateDto[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, string>>({});
  const [revokeTarget, setRevokeTarget] = useState<AdminCertificateDto | null>(null);
  const [revokeReason, setRevokeReason] = useState("");

  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/admin/batches?limit=100", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await res.json();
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

  const loadBatchData = useCallback(async (signal?: AbortSignal) => {
    if (!batchId) {
      setProgress(null);
      setCerts([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [progRes, certRes] = await Promise.all([
        fetch(`/api/admin/progress?batchId=${encodeURIComponent(batchId)}`, {
          cache: "no-store",
          signal,
        }),
        fetch(`/api/admin/certificates?batchId=${encodeURIComponent(batchId)}&limit=100`, {
          cache: "no-store",
          signal,
        }),
      ]);
      const progData = await progRes.json();
      const certData = await certRes.json();
      if (signal?.aborted) return;
      if (!progRes.ok) {
        setError(formatApiError(progData, "Failed to load batch eligibility."));
        return;
      }
      if (!certRes.ok) {
        setError(formatApiError(certData, "Failed to load certificates."));
        return;
      }
      setProgress(progData);
      setCerts(certData.items ?? []);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setError("Network error while loading certificate data.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [batchId]);

  useEffect(() => {
    const controller = new AbortController();
    loadBatchData(controller.signal);
    return () => controller.abort();
  }, [loadBatchData]);

  const handleIssue = async (studentUserId: string) => {
    const scoreRaw = quizScores[studentUserId] ?? "";
    const score = Number(scoreRaw);
    if (!scoreRaw.trim() || Number.isNaN(score) || score < 60 || score > 100) {
      setError("Enter a final quiz score between 60 and 100 before issuing.");
      return;
    }

    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentUserId, batchId, finalQuizScore: score }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not issue certificate."));
        return;
      }
      setNotice(`Issued certificate ${data.certificateCode} for ${data.recipientName}.`);
      await loadBatchData();
    } catch {
      setError("Network error while issuing certificate.");
    } finally {
      setBusy(false);
    }
  };

  const handleRevoke = async () => {
    if (!revokeTarget) return;
    if (revokeReason.trim().length < 5) {
      setError("Revocation reason must be at least 5 characters.");
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/certificates/${encodeURIComponent(revokeTarget.id)}/revoke`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: revokeReason.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not revoke certificate."));
        return;
      }
      setNotice(`Certificate ${data.certificateCode} has been revoked.`);
      setRevokeTarget(null);
      setRevokeReason("");
      await loadBatchData();
    } catch {
      setError("Network error while revoking certificate.");
    } finally {
      setBusy(false);
    }
  };

  const copyVerifyLink = async (cert: AdminCertificateDto) => {
    const url = `${window.location.origin}/verify/${encodeURIComponent(cert.certificateCode)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(cert.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setError("Could not copy verification link.");
    }
  };

  const activeCertByStudent = new Map<string, AdminCertificateDto>();
  for (const c of certs) {
    if (c.status === "ISSUED") {
      activeCertByStudent.set(c.studentUserId, c);
    }
  }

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

      {/* Batch Selector */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <label htmlFor="cert-batch" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Select Batch
        </label>
        <select
          id="cert-batch"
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

      {/* Student Eligibility & Issuance Table */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="px-5 py-4 border-b border-[#E6D6DD] bg-[#FFF9FB]">
          <h2 className="text-base font-serif font-bold text-[#2B1B24]">Student Eligibility &amp; Issuance</h2>
          <p className="text-xs text-slate-600">
            Requires Online ≥ 10, Practical ≥ 4, Camp ≥ 1, and Final Quiz ≥ 60%.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9FB]/60 border-b border-[#E6D6DD] text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Attendance</th>
                <th className="px-4 py-3 font-semibold">Quiz Score (%)</th>
                <th className="px-4 py-3 font-semibold">Certificate</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2E6EB]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : !progress || progress.students.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No active students in this batch.
                  </td>
                </tr>
              ) : (
                progress.students.map(({ student, progress: stProg }) => {
                  const activeCert = activeCertByStudent.get(student.id);
                  return (
                    <tr key={student.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#2B1B24]">{student.fullName}</div>
                        <div className="text-xs text-slate-500">{student.email}</div>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <div>{stProg.overall.attendancePercent}%</div>
                        <div className={stProg.attendanceEligible ? "text-emerald-700 font-semibold" : "text-amber-700"}>
                          {stProg.attendanceEligible ? "Met" : "Incomplete"}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {activeCert ? (
                          <span className="text-xs text-slate-700">
                            {activeCert.finalQuizScoreSnapshot ?? "—"}%
                          </span>
                        ) : (
                          <input
                            type="number"
                            min={60}
                            max={100}
                            value={quizScores[student.id] ?? ""}
                            onChange={(e) =>
                              setQuizScores((prev) => ({
                                ...prev,
                                [student.id]: e.target.value,
                              }))
                            }
                            placeholder="60–100"
                            disabled={!stProg.attendanceEligible || busy}
                            className="w-24 px-2.5 py-1 rounded-[8px] border border-[#E6D6DD] text-xs disabled:opacity-50"
                          />
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {activeCert ? (
                          <div>
                            <span className="font-mono font-semibold text-emerald-700">
                              {activeCert.certificateCode}
                            </span>
                            <div className="text-[11px] text-slate-500">
                              {formatDateTimeDDMMYYYY(activeCert.issuedAt)}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-500">Not issued</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {activeCert ? (
                          <div className="inline-flex gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              shape="rounded"
                              onClick={() => copyVerifyLink(activeCert)}
                            >
                              {copiedId === activeCert.id ? "Copied!" : "Copy Link"}
                            </Button>
                            <Button
                              type="button"
                              variant="outline-burgundy"
                              size="sm"
                              shape="rounded"
                              disabled={busy}
                              onClick={() => {
                                setRevokeTarget(activeCert);
                                setRevokeReason("");
                              }}
                            >
                              Revoke
                            </Button>
                          </div>
                        ) : (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            shape="rounded"
                            disabled={!stProg.attendanceEligible || busy}
                            onClick={() => handleIssue(student.id)}
                          >
                            Issue
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revoked History */}
      {certs.some((c) => c.status === "REVOKED") && (
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#2B1B24]">Revoked Certificates</h3>
          <div className="space-y-2 text-xs">
            {certs
              .filter((c) => c.status === "REVOKED")
              .map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-2 bg-rose-50/60 border border-rose-200 rounded-xl px-4 py-2.5"
                >
                  <div>
                    <span className="font-mono font-semibold text-rose-800">{c.certificateCode}</span>{" "}
                    — {c.recipientName}
                    {c.revokedReason && <div className="text-rose-700 mt-0.5">Reason: {c.revokedReason}</div>}
                  </div>
                  <span className="text-rose-700">
                    Revoked {formatDateTimeDDMMYYYY(c.revokedAt)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Revoke Modal */}
      {revokeTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-serif font-bold text-[#2B1B24]">
              Revoke Certificate
            </h3>
            <p className="text-xs text-slate-600">
              Revoking <span className="font-mono font-semibold">{revokeTarget.certificateCode}</span> ({revokeTarget.recipientName}) will mark it as REVOKED on the public verification page.
            </p>
            <textarea
              rows={3}
              maxLength={300}
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              placeholder="Enter reason for revocation (min 5 characters)..."
              className="w-full px-3 py-2 rounded-[10px] border border-[#E6D6DD] text-sm"
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                shape="rounded"
                onClick={() => setRevokeTarget(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                shape="rounded"
                disabled={busy}
                onClick={handleRevoke}
              >
                {busy ? "Revoking..." : "Confirm Revoke"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
