"use client";

import React, { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type {
  AdminEnrollmentDetail,
  AdminEnrollmentListItem,
  OneTimeCredentialsPayload,
} from "@/lib/admin/enrollments";
import type { EnrollmentStatus } from "@/lib/enrollments/types";
import { formatApiError } from "./formatApiError";
import { formatDateDDMMYYYY, formatDateTimeDDMMYYYY } from "./dateFormat";

const STATUS_TABS: Array<{ value: "" | EnrollmentStatus; label: string }> = [
  { value: "", label: "All" },
  { value: "PENDING_GUARDIAN_CONSENT", label: "Pending Consent" },
  { value: "CONSENTED", label: "Consented" },
  { value: "APPROVED", label: "Approved" },
  { value: "REVIEW_REQUIRED", label: "Review Required" },
  { value: "WITHDRAWN", label: "Withdrawn" },
];

const STATUS_BADGE: Record<EnrollmentStatus, string> = {
  PENDING_GUARDIAN_CONSENT: "bg-amber-50 text-amber-800 border-amber-200",
  CONSENTED: "bg-sky-50 text-sky-800 border-sky-200",
  APPROVED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  LINK_EXPIRED: "bg-slate-100 text-slate-700 border-slate-300",
  REVIEW_REQUIRED: "bg-orange-50 text-orange-800 border-orange-200",
  WITHDRAWN: "bg-rose-50 text-rose-800 border-rose-200",
};

const CONSENT_LABELS: Array<{ key: keyof AdminEnrollmentDetail["guardianConsent"]["consents"]; label: string }> = [
  { key: "enrolmentAndPracticals", label: "Enrolment & 4 practical trainings" },
  { key: "safeguardingAndSafetySharing", label: "Safeguarding & safety info sharing" },
  { key: "medicalCampVolunteering", label: "AFF free medical camp volunteering" },
  { key: "under18GynaecologistConsultation", label: "Free gynaecologist consultation (under 18)" },
  { key: "certificateAndNonClinicalScope", label: "Certificate completion-only / non-clinical scope" },
];

function fmtDate(iso?: string | null): string {
  return formatDateTimeDDMMYYYY(iso);
}

export default function AdminEnrollmentsClient() {
  const [statusFilter, setStatusFilter] = useState<"" | EnrollmentStatus>("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<AdminEnrollmentListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedDetail, setSelectedDetail] = useState<AdminEnrollmentDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  const [approveEmailOverride, setApproveEmailOverride] = useState("");
  const [statusUpdateValue, setStatusUpdateValue] = useState<"WITHDRAWN" | "REVIEW_REQUIRED">("REVIEW_REQUIRED");
  const [statusReason, setStatusReason] = useState("");

  const [credentialsModal, setCredentialsModal] = useState<OneTimeCredentialsPayload | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchList = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (statusFilter) params.set("status", statusFilter);
      if (searchQuery) params.set("search", searchQuery);

      const res = await fetch(`/api/admin/enrollments?${params.toString()}`, {
        cache: "no-store",
        signal,
      });
      const data = await res.json();
      if (signal?.aborted) return;
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load enrollments."));
        return;
      }
      setItems(data.items);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
      setError("Network error while loading enrollments.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [page, statusFilter, searchQuery]);

  // ফিল্টার/পেজ পরিবর্তনের সময় পুরোনো রিকোয়েস্ট বাতিল করতে AbortController
  useEffect(() => {
    const controller = new AbortController();
    fetchList(controller.signal);
    return () => controller.abort();
  }, [fetchList]);

  const openDetail = async (id: string) => {
    setDetailLoading(true);
    setActionError(null);
    setApproveEmailOverride("");
    setStatusReason("");
    try {
      const res = await fetch(`/api/admin/enrollments/${id}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Failed to load enrollment details."));
        return;
      }
      setSelectedDetail(data);
    } catch {
      setError("Network error while loading details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedDetail) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const body = approveEmailOverride.trim()
        ? { loginEmail: approveEmailOverride.trim() }
        : {};
      const res = await fetch(`/api/admin/enrollments/${selectedDetail.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(formatApiError(data, "Approval failed."));
        return;
      }
      setCredentialsModal(data.credentials);
      await fetchList();
      await openDetail(selectedDetail.id);
    } catch {
      setActionError("Network error during approval.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedDetail) return;
    if (statusReason.trim().length < 3) {
      setActionError("Please enter a short reason (at least 3 characters).");
      return;
    }
    setActionBusy(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/enrollments/${selectedDetail.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: statusUpdateValue, reason: statusReason.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(formatApiError(data, "Status update failed."));
        return;
      }
      setStatusReason("");
      await fetchList();
      await openDetail(selectedDetail.id);
    } catch {
      setActionError("Network error updating status.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleResendConsent = async () => {
    if (!selectedDetail) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/enrollments/${selectedDetail.id}/resend-consent`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(formatApiError(data, "Failed to resend consent email."));
        return;
      }
      await fetchList();
      await openDetail(selectedDetail.id);
    } catch {
      setActionError("Network error while resending consent email.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeactivate = async () => {
    if (!selectedDetail) return;
    setActionBusy(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/enrollments/${selectedDetail.id}/deactivate`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(formatApiError(data, "Failed to deactivate student account."));
        return;
      }
      await fetchList();
      await openDetail(selectedDetail.id);
    } catch {
      setActionError("Network error deactivating student.");
    } finally {
      setActionBusy(false);
    }
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Filters & Search */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-4 sm:p-5 space-y-4 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <button
                key={tab.value || "ALL"}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.value);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[#8E1245] text-white border-[#8E1245]"
                    : "bg-[#FFF9FB] text-[#2B1B24] border-[#E6D6DD] hover:border-[#8E1245]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setSearchQuery(searchInput.trim());
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by student name or 24-hex reference ID..."
            className="flex-1 px-4 py-2 bg-white border border-[#E6D6DD] rounded-[10px] text-sm text-[#2B1B24] focus:outline-none focus:border-[#8E1245] focus:ring-2 focus:ring-[#8E1245]/20"
          />
          <Button type="submit" variant="primary" size="sm" shape="rounded">
            Search
          </Button>
          {searchQuery && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              shape="rounded"
              onClick={() => {
                setSearchInput("");
                setSearchQuery("");
                setPage(1);
              }}
            >
              Clear
            </Button>
          )}
        </form>
      </div>

      {error && (
        <div className="bg-rose-50 border border-red-300 text-red-800 p-4 rounded-xl text-sm" role="alert">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FFF9FB] border-b border-[#E6D6DD] text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Class / School</th>
                <th className="px-4 py-3 font-semibold">Guardian</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Seat</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D6DD]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    Loading enrollments...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    No enrollments found.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FFF9FB]/60 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#2B1B24]">{item.studentFullName}</div>
                      <div className="text-[11px] font-mono text-slate-500">{item.id}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#2B1B24]">Class {item.classGrade}</div>
                      <div className="text-xs text-slate-500">{item.schoolName}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[#2B1B24]">{item.guardianFullName}</div>
                      <div className="text-xs text-slate-500">
                        {item.guardianConsentCompleted ? "Consent verified" : "Consent pending"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[item.status]}`}
                      >
                        {item.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {item.applyForSponsoredSeat ? (
                        <span className="font-semibold text-[#8E1245]">Sponsored</span>
                      ) : (
                        <span className="text-slate-600">Standard</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">{fmtDate(item.createdAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        type="button"
                        variant="outline-burgundy"
                        size="sm"
                        shape="rounded"
                        onClick={() => openDetail(item.id)}
                      >
                        Review
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#FFF9FB] border-t border-[#E6D6DD] text-xs text-slate-600">
          <span>
            Showing page <strong>{page}</strong> of <strong>{totalPages}</strong> ({total} total)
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
      </div>

      {/* Detail Modal */}
      {(detailLoading || selectedDetail) && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl">
            {detailLoading || !selectedDetail ? (
              <p className="text-sm text-slate-500 py-8 text-center">Loading details...</p>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[#E6D6DD] pb-4">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-serif font-bold text-[#2B1B24]">
                      {selectedDetail.student.fullName}
                    </h2>
                    <p className="text-xs font-mono text-slate-500">ID: {selectedDetail.id}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[selectedDetail.status]}`}
                      >
                        {selectedDetail.status.replace(/_/g, " ")}
                      </span>
                      {selectedDetail.applyForSponsoredSeat && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF2F6] text-[#8E1245] border border-[#E5B8C8]">
                          Sponsored Seat Requested
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDetail(null)}
                    className="text-slate-500 hover:text-[#2B1B24] text-xl leading-none px-2 py-1"
                    aria-label="Close modal"
                  >
                    ✕
                  </button>
                </div>

                {actionError && (
                  <div className="bg-rose-50 border border-red-300 text-red-800 p-3 rounded-xl text-xs font-medium" role="alert">
                    {actionError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <section className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#8E1245] text-xs uppercase tracking-wider">Student Details</h3>
                    <p><strong>DOB:</strong> {formatDateDDMMYYYY(selectedDetail.student.dateOfBirth)}</p>
                    <p><strong>Age:</strong> {selectedDetail.student.age}</p>
                    <p><strong>Class:</strong> {selectedDetail.student.classGrade}</p>
                    <p><strong>School:</strong> {selectedDetail.student.schoolName}</p>
                  </section>

                  <section className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#8E1245] text-xs uppercase tracking-wider">Parent / Guardian</h3>
                    <p><strong>Name:</strong> {selectedDetail.guardian.fullName} ({selectedDetail.guardian.relationship})</p>
                    <p><strong>Phone:</strong> {selectedDetail.guardian.contactNumber}</p>
                    <p><strong>Email:</strong> {selectedDetail.guardian.email}</p>
                    <p><strong>Area:</strong> {selectedDetail.guardian.residentialAddressArea}</p>
                  </section>

                  <section className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#8E1245] text-xs uppercase tracking-wider">Emergency Contact</h3>
                    {selectedDetail.emergencyContact.isDifferentFromGuardian ? (
                      <>
                        <p><strong>Name:</strong> {selectedDetail.emergencyContact.name}</p>
                        <p><strong>Phone:</strong> {selectedDetail.emergencyContact.contactNumber}</p>
                      </>
                    ) : (
                      <p className="text-slate-600">Same as parent/guardian</p>
                    )}
                  </section>

                  <section className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 space-y-1.5">
                    <h3 className="font-semibold text-[#8E1245] text-xs uppercase tracking-wider">Consultation Preference</h3>
                    <p className="capitalize">
                      <strong>Accompanying:</strong>{" "}
                      {selectedDetail.consultationSupport.accompanyingPreference.replace(/_/g, " ")}
                    </p>
                    <p className="text-xs text-slate-600">
                      <strong>Student Assent:</strong>{" "}
                      {selectedDetail.studentAgreement.voluntaryJoin &&
                      selectedDetail.studentAgreement.understandsRoleAndCertificate
                        ? `Confirmed (${selectedDetail.studentAgreement.agreementDate})`
                        : "Incomplete"}
                    </p>
                  </section>
                </div>

                {/* Restricted Admin-Only Safeguarding Notes */}
                <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-1">
                  <h3 className="font-semibold text-amber-900 text-xs uppercase tracking-wider">
                    🔒 Restricted Safeguarding / Medical / Accessibility Notes (Admin Only)
                  </h3>
                  <p className="text-sm text-amber-950 whitespace-pre-wrap">
                    {selectedDetail.consultationSupport.accessibilityMedicalSafeguardingNotes?.trim() ||
                      "No notes provided."}
                  </p>
                </section>

                {/* 5 Guardian Consents */}
                <section className="border border-[#E6D6DD] rounded-xl p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-[#2B1B24] text-sm">Guardian Consent (Part 6)</h3>
                    <div className="flex flex-wrap items-center gap-2">
                      {!selectedDetail.guardianConsent.completed && selectedDetail.consentDeliveryStatus && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                            selectedDetail.consentDeliveryStatus === "SENT"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-rose-50 text-rose-800 border-rose-200"
                          }`}
                        >
                          Email: {selectedDetail.consentDeliveryStatus}
                          {selectedDetail.consentLastSentAt
                            ? ` · ${fmtDate(selectedDetail.consentLastSentAt)}`
                            : ""}
                        </span>
                      )}
                      {!selectedDetail.guardianConsent.completed &&
                        (selectedDetail.status === "PENDING_GUARDIAN_CONSENT" ||
                          selectedDetail.status === "LINK_EXPIRED") && (
                          <Button
                            type="button"
                            variant="outline-burgundy"
                            size="sm"
                            shape="rounded"
                            disabled={actionBusy}
                            onClick={handleResendConsent}
                          >
                            {actionBusy ? "Sending..." : "Resend Consent Email"}
                          </Button>
                        )}
                      <span className="text-xs text-slate-500">
                        {selectedDetail.guardianConsent.completed
                          ? `Signed by ${selectedDetail.guardianConsent.guardianName} · ${fmtDate(selectedDetail.guardianConsent.consentedAt)}`
                          : "Not completed yet"}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {CONSENT_LABELS.map((c) => {
                      const ok = selectedDetail.guardianConsent.consents[c.key];
                      return (
                        <li key={c.key} className="flex items-center gap-2">
                          <span className={ok ? "text-emerald-600 font-bold" : "text-slate-400"}>
                            {ok ? "✓" : "○"}
                          </span>
                          <span className={ok ? "text-[#2B1B24]" : "text-slate-500"}>{c.label}</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Linked Account & Soft-Deactivate */}
                {selectedDetail.linkedUser && (
                  <section className="border border-[#E6D6DD] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFF9FB]">
                    <div className="text-xs space-y-1">
                      <p className="font-semibold text-[#2B1B24]">
                        Linked Student Account: <span className="font-mono">{selectedDetail.linkedUser.email}</span>
                      </p>
                      <p className="text-slate-600">
                        Status:{" "}
                        <strong className={selectedDetail.linkedUser.isActive ? "text-emerald-700" : "text-rose-700"}>
                          {selectedDetail.linkedUser.isActive ? "Active" : "Deactivated"}
                        </strong>{" "}
                        · Password Rotation:{" "}
                        {selectedDetail.linkedUser.mustChangePassword ? "Pending first login" : "Completed"}
                      </p>
                    </div>
                    {selectedDetail.linkedUser.isActive && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        shape="rounded"
                        disabled={actionBusy}
                        onClick={handleDeactivate}
                      >
                        Deactivate Account
                      </Button>
                    )}
                  </section>
                )}

                {/* Approve & Provision */}
                {selectedDetail.status === "CONSENTED" && !selectedDetail.linkedUserId && (
                  <section className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-4 space-y-3">
                    <h3 className="font-semibold text-emerald-900 text-sm">
                      Approve &amp; Provision Student Account
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        value={approveEmailOverride}
                        onChange={(e) => setApproveEmailOverride(e.target.value)}
                        placeholder={`Optional login email (default: ${selectedDetail.guardian.email})`}
                        className="flex-1 px-3 py-2 bg-white border border-emerald-300 rounded-[10px] text-xs"
                      />
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        shape="rounded"
                        disabled={actionBusy}
                        onClick={handleApprove}
                      >
                        {actionBusy ? "Approving..." : "Approve & Create Account"}
                      </Button>
                    </div>
                  </section>
                )}

                {/* Safe Status Update (WITHDRAWN / REVIEW_REQUIRED) */}
                <section className="border border-[#E6D6DD] rounded-xl p-4 space-y-3">
                  <h3 className="font-semibold text-[#2B1B24] text-sm">Update Status (Preserves Audit Trail)</h3>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={statusUpdateValue}
                      onChange={(e) =>
                        setStatusUpdateValue(e.target.value as "WITHDRAWN" | "REVIEW_REQUIRED")
                      }
                      className="px-3 py-2 bg-white border border-[#E6D6DD] rounded-[10px] text-xs"
                    >
                      <option value="REVIEW_REQUIRED">Review Required</option>
                      <option value="WITHDRAWN">Withdrawn</option>
                    </select>
                    <input
                      type="text"
                      value={statusReason}
                      onChange={(e) => setStatusReason(e.target.value)}
                      placeholder="Reason for status change..."
                      className="flex-1 px-3 py-2 bg-white border border-[#E6D6DD] rounded-[10px] text-xs"
                    />
                    <Button
                      type="button"
                      variant="outline-burgundy"
                      size="sm"
                      shape="rounded"
                      disabled={actionBusy}
                      onClick={handleStatusUpdate}
                    >
                      Update
                    </Button>
                  </div>
                </section>

                {/* Audit Trail */}
                <section className="space-y-2">
                  <h3 className="font-semibold text-[#2B1B24] text-xs uppercase tracking-wider">Audit Trail</h3>
                  <ul className="space-y-1.5 text-xs border-l-2 border-[#E6D6DD] pl-3">
                    {selectedDetail.auditTrail.map((evt, idx) => (
                      <li key={`${evt.at}-${idx}`} className="text-slate-600">
                        <strong className="text-[#2B1B24]">{evt.event}</strong> · {evt.summary}
                        <div className="text-[11px] text-slate-400">
                          {evt.actor} — {fmtDate(evt.at)}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}
          </div>
        </div>
      )}

      {/* One-Time Copy Credentials Modal */}
      {credentialsModal && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="space-y-1">
              <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold">
                One-Time Credentials — Shown Once
              </span>
              <h2 className="text-xl font-serif font-bold text-[#2B1B24]">
                Student Account Created
              </h2>
              <p className="text-xs text-slate-600">
                Copy and share these credentials securely via email. The temporary password is not stored and cannot be viewed again.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { key: "url", label: "Login URL", value: credentialsModal.loginUrl },
                { key: "email", label: "Email / Login ID", value: credentialsModal.email },
                { key: "pw", label: "Temporary Password", value: credentialsModal.temporaryPassword },
              ].map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-2 bg-[#FFF9FB] border border-[#E6D6DD] rounded-lg px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">{row.label}</div>
                    <div className="font-mono font-semibold text-[#2B1B24] truncate">{row.value}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(row.key, row.value)}
                    className="px-2.5 py-1 rounded-md border border-[#E6D6DD] bg-white hover:border-[#8E1245] text-[#8E1245] font-semibold shrink-0"
                  >
                    {copiedKey === row.key ? "Copied!" : "Copy"}
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#2B1B24]">Email Handoff Template</span>
                <button
                  type="button"
                  onClick={() => copyText("tpl", credentialsModal.whatsappHandoffMessage)}
                  className="text-[#8E1245] font-semibold hover:underline"
                >
                  {copiedKey === "tpl" ? "Copied!" : "Copy Message"}
                </button>
              </div>
              <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-[11px] font-mono whitespace-pre-wrap text-slate-800">
                {credentialsModal.whatsappHandoffMessage}
              </pre>
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                variant="primary"
                size="sm"
                shape="rounded"
                onClick={() => setCredentialsModal(null)}
              >
                Done (I Have Copied It)
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
