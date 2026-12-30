/**
 * ফাইল: components/certificates/CertificateVerifyClient.tsx
 * বিবরণ: পাবলিক সার্টিফিকেট কোড লুকআপ ফর্ম ও ন্যূনতম নন-PII ভেরিফিকেশন কার্ড।
 */
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import type { PublicCertificateVerificationDto } from "@/lib/certificates/service";
import { formatDateDDMMYYYY } from "@/components/admin/dateFormat";

export interface CertificateVerifyClientProps {
  initialCode?: string;
  initialResult?: PublicCertificateVerificationDto | null;
  initialNotFound?: boolean;
}

export default function CertificateVerifyClient({
  initialCode = "",
  initialResult = null,
  initialNotFound = false,
}: CertificateVerifyClientProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!/^HOPE-\d{4}-[A-F0-9]{12}$/.test(cleaned)) {
      setError("Enter a valid certificate code (format: HOPE-YYYY-XXXXXXXXXXXX).");
      return;
    }
    setError(null);
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E6D6DD] rounded-2xl p-5 flex flex-col sm:flex-row gap-3 shadow-[0_4px_20px_rgba(42,27,36,0.03)]"
      >
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="HOPE-2026-XXXXXXXXXXXX"
          aria-label="Certificate verification code"
          className="flex-1 px-4 py-2.5 rounded-[10px] border border-[#E6D6DD] font-mono text-sm text-[#2B1B24] focus:outline-none focus:border-[#8E1245] focus:ring-2 focus:ring-[#8E1245]/20"
        />
        <Button type="submit" variant="primary" size="md" shape="rounded">
          Verify
        </Button>
      </form>

      {error && (
        <div role="alert" className="p-3 rounded-[10px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
          {error}
        </div>
      )}

      {initialNotFound && (
        <div className="bg-white border border-rose-200 rounded-2xl p-6 text-center space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold border border-rose-200">
            NOT FOUND
          </span>
          <h2 className="text-xl font-serif font-bold text-[#2B1B24]">
            No Matching Certificate
          </h2>
          <p className="text-sm text-slate-600">
            We could not verify a certificate with code{" "}
            <span className="font-mono font-semibold">{initialCode}</span>. Please double-check the code and try again.
          </p>
        </div>
      )}

      {initialResult && (
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 sm:p-8 space-y-5 shadow-[0_8px_24px_rgba(42,27,36,0.05)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6D6DD] pb-4">
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-semibold border ${
                initialResult.status === "VALID"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-rose-50 text-rose-800 border-rose-200"
              }`}
            >
              {initialResult.status}
            </span>
            <span className="font-mono text-xs text-slate-600">
              {initialResult.certificateCode}
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Recipient</dt>
              <dd className="font-serif font-bold text-lg text-[#2B1B24]">
                {initialResult.recipientName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Programme</dt>
              <dd className="font-semibold text-[#2B1B24]">{initialResult.programTitle}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Batch</dt>
              <dd className="text-[#2B1B24]">
                {initialResult.batchCode} — {initialResult.batchName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Issued On</dt>
              <dd className="text-[#2B1B24]">{formatDateDDMMYYYY(initialResult.issuedAt)}</dd>
            </div>
            {initialResult.status === "REVOKED" && initialResult.revokedAt && (
              <div>
                <dt className="text-xs text-rose-600">Revoked On</dt>
                <dd className="font-semibold text-rose-800">
                  {formatDateDDMMYYYY(initialResult.revokedAt)}
                </dd>
              </div>
            )}
          </dl>

          <p className="text-[11px] text-slate-500 bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-3 leading-relaxed">
            {initialResult.disclaimer}
          </p>
        </div>
      )}
    </div>
  );
}
