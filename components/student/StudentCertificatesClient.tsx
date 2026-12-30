/**
 * ফাইল: components/student/StudentCertificatesClient.tsx
 * বিবরণ: স্টুডেন্টের নিজস্ব সার্টিফিকেট প্রদর্শন, ভেরিফিকেশন লিংক কপি ও প্রিন্ট-ফ্রেন্ডলি ভিউ।
 */
"use client";

import React, { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { StudentCertificateDto } from "@/lib/certificates/service";
import { formatApiError } from "@/components/admin/formatApiError";
import { formatDateDDMMYYYY } from "@/components/admin/dateFormat";

export default function StudentCertificatesClient() {
  const [items, setItems] = useState<StudentCertificateDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/student/certificates", {
          cache: "no-store",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) {
          setError(formatApiError(body, "Failed to load certificates."));
          return;
        }
        setItems(body.items ?? []);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setError("Network error while loading certificates.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  const copyVerifyLink = async (cert: StudentCertificateDto) => {
    const url = `${window.location.origin}/verify/${encodeURIComponent(cert.certificateCode)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(cert.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setError("Could not copy verification link.");
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500 py-10 text-center">Loading certificates...</p>;
  }
  if (error) {
    return (
      <div role="alert" className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
        {error}
      </div>
    );
  }
  if (items.length === 0) {
    return (
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 text-center space-y-2">
        <h2 className="text-xl font-serif font-bold text-[#2B1B24]">No Certificate Issued Yet</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Once you meet attendance requirements (Online ≥ 10/12, Practical 4/4, Medical Camp ≥ 1) and pass the final quiz (≥ 60%), your Health Ambassador certificate will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {items.map((cert) => {
        const isRevoked = cert.status === "REVOKED";
        return (
        <article
          key={cert.id}
          className={`rounded-2xl p-6 sm:p-10 space-y-6 ${
            isRevoked
              ? "bg-slate-50 border-2 border-rose-300 opacity-90 print:hidden"
              : "bg-white border-2 border-[#8E1245]/30 shadow-[0_8px_30px_rgba(42,27,36,0.06)] print:border-[#8E1245] print:shadow-none"
          }`}
        >
          {isRevoked && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 text-center text-sm font-semibold text-rose-800"
            >
              REVOKED — This certificate is no longer valid and cannot be printed.
            </div>
          )}

          <div className="text-center space-y-2 border-b border-[#E6D6DD] pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8E1245]">
              Asian Fertility Foundation
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B24]">
              {cert.programTitle}
            </h2>
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Certificate of Completion
            </p>
          </div>

          <div className="text-center space-y-2 py-2">
            <p className="text-sm text-slate-600">This certifies that</p>
            <p
              className={`text-3xl sm:text-4xl font-serif font-bold ${
                isRevoked ? "text-slate-500 line-through" : "text-[#8E1245]"
              }`}
            >
              {cert.recipientName}
            </p>
            <p className="text-sm text-slate-600">
              has completed the 16-week programme with cohort{" "}
              <strong className="text-[#2B1B24]">
                {cert.batchCode} ({cert.batchName})
              </strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4">
            <div>
              <p className="text-slate-500">Verification Code</p>
              <p className="font-mono font-semibold text-[#2B1B24] mt-0.5">{cert.certificateCode}</p>
            </div>
            <div>
              <p className="text-slate-500">Issued On</p>
              <p className="font-semibold text-[#2B1B24] mt-0.5">{formatDateDDMMYYYY(cert.issuedAt)}</p>
            </div>
            <div>
              <p className="text-slate-500">Status</p>
              <p
                className={`font-semibold mt-0.5 ${
                  isRevoked ? "text-rose-700" : "text-emerald-700"
                }`}
              >
                {isRevoked ? "REVOKED" : "VALID"}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            This Health Ambassador certificate recognises course completion only. It is not a medical, clinical, or first-aid licence. Participants educate and refer, never diagnose or advise on treatment.
          </p>

          <div className="flex flex-wrap justify-center gap-3 print:hidden">
            {!isRevoked && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                shape="rounded"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </Button>
            )}
            <Button
              type="button"
              variant="outline-burgundy"
              size="sm"
              shape="rounded"
              onClick={() => copyVerifyLink(cert)}
            >
              {copiedId === cert.id ? "Link Copied!" : "Copy Verification Link"}
            </Button>
          </div>
        </article>
        );
      })}
    </div>
  );
}
