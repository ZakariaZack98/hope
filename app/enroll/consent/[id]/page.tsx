import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { objectIdSchema } from "@/lib/enrollments/schemas";
import { getConsentStatus } from "@/lib/enrollments/service";
import GuardianConsentForm from "@/components/enroll/GuardianConsentForm";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Guardian Consent — HOPE by AFF",
  robots: { index: false, follow: false },
};

interface ConsentPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    token?: string;
  }>;
}

/**
 * Guardian Consent verification page (Part 6) for HOPE by AFF Enrolment (Server Component).
 */
export default async function ConsentPage({ params, searchParams }: ConsentPageProps) {
  const { id } = await params;
  const { token } = await searchParams;

  const idParsed = objectIdSchema.safeParse(id);
  if (!idParsed.success) {
    return (
      <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center max-w-lg w-full space-y-4">
          <Pill variant="meta" size="md">Invalid Request</Pill>
          <h1 className="text-2xl font-serif text-[#2B1B24]">Invalid Enrolment ID</h1>
          <p className="text-slate-600 text-sm">
            The provided enrolment identifier is invalid or malformed.
          </p>
          <div className="pt-4">
            <Button href="/" variant="primary" size="md">Return Home</Button>
          </div>
        </div>
      </main>
    );
  }

  const result = await getConsentStatus(id, token);
  if (!result.ok) {
    if (result.code === "NOT_FOUND") {
      return (
        <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
          <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center max-w-lg w-full space-y-4">
            <Pill variant="meta" size="md">Not Found</Pill>
            <h1 className="text-2xl font-serif text-[#2B1B24]">Enrolment Not Found</h1>
            <p className="text-slate-600 text-sm">
              We could not find an active enrolment record matching this ID.
            </p>
            <div className="pt-4">
              <Button href="/" variant="primary" size="md">Return Home</Button>
            </div>
          </div>
        </main>
      );
    }

    return (
      <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center max-w-lg w-full space-y-4">
          <Pill variant="meta" size="md">Unauthorized / Invalid Link</Pill>
          <h1 className="text-2xl font-serif text-[#2B1B24]">Invalid Consent Token</h1>
          <p className="text-slate-600 text-sm">
            The consent link is missing a valid security token or the token is incorrect. Please use the exact link sent to your email address.
          </p>
          <div className="pt-4">
            <Button href="/" variant="primary" size="md">Return Home</Button>
          </div>
        </div>
      </main>
    );
  }

  const data = result.data;

  // 1. Already consented state
  if (data.status === "CONSENTED") {
    const consentedDateFormatted = data.guardianConsentDate
      ? new Date(data.guardianConsentDate).toLocaleDateString("en-US", { dateStyle: "medium" })
      : "Recently";

    return (
      <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center max-w-lg w-full space-y-6">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-serif">
            ✓
          </div>
          <div className="space-y-2">
            <Pill variant="badge" size="md">CONSENTED</Pill>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#2B1B24]">
              Consent Already Confirmed
            </h1>
            <p className="text-slate-600 text-sm">
              Guardian consent for <strong className="text-[#2B1B24]">{data.studentFirstName}</strong> (Class {data.classGrade}) was successfully recorded on {consentedDateFormatted}.
            </p>
          </div>
          <div className="pt-2">
            <Button href="/" variant="primary" size="md">Return to HOPE by AFF</Button>
          </div>
        </div>
      </main>
    );
  }

  // 2. Expired link state
  const isExpired = Date.now() > Date.parse(data.linkExpiresAt);
  if (isExpired) {
    return (
      <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center max-w-lg w-full space-y-4">
          <Pill variant="meta" size="md">Link Expired</Pill>
          <h1 className="text-2xl font-serif text-[#2B1B24]">Consent Link Expired</h1>
          <p className="text-slate-600 text-sm">
            This guardian consent verification link has expired (valid for 7 days from application). Please contact support or request a new link.
          </p>
          <div className="pt-4">
            <Button href="/" variant="primary" size="md">Return Home</Button>
          </div>
        </div>
      </main>
    );
  }

  // 4. Valid pending link state
  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center space-y-3">
          <Pill variant="badge" size="md">
            Part 6 · Guardian Consent
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#2B1B24]">
            HOPE by AFF Guardian Consent
          </h1>
          <p className="text-slate-600 text-base font-medium">
            Consent for <span className="text-[#8E1245] font-semibold">{data.studentFirstName}</span> (Class {data.classGrade})
          </p>
        </header>

        <GuardianConsentForm enrollmentId={id} token={token!} />
      </div>
    </main>
  );
}
