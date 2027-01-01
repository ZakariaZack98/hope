"use client";

import React from "react";
import Link from "next/link";
import { CreateEnrollmentResponse } from "@/lib/enrollments/types";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

export interface EnrollmentConfirmationProps {
  response: CreateEnrollmentResponse;
}

/**
 * Displays enrollment confirmation and guardian consent email status after successful submission.
 */
export default function EnrollmentConfirmation({ response }: EnrollmentConfirmationProps) {
  const expiresFormatted = new Date(response.whatsappConsentWorkflow.linkExpiresAt).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const emailSent = response.consentDeliveryStatus === "SENT";

  return (
    <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center space-y-6 max-w-2xl mx-auto">
      <div className="w-16 h-16 bg-[#FFF2F6] text-[#8E1245] rounded-full flex items-center justify-center mx-auto text-2xl font-serif">
        ✓
      </div>

      <div className="space-y-2">
        <Pill variant="badge" size="md">
          {response.status.replace(/_/g, " ")}
        </Pill>
        <h2 className="text-2xl sm:text-3xl font-serif text-[#2B1B24]">
          Enrolment Application Submitted
        </h2>
        <p className="text-slate-600 text-sm max-w-lg mx-auto">
          Thank you for enrolling in HOPE by AFF. Your registration has been securely recorded.
        </p>
      </div>

      <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-5 text-left space-y-3 text-sm">
        <div className="flex justify-between items-center border-b border-[#E6D6DD]/60 pb-2">
          <span className="text-slate-500 font-medium">Reference ID:</span>
          <span className="font-mono text-[#2B1B24] font-semibold">{response._id}</span>
        </div>
        <div className="flex justify-between items-center border-b border-[#E6D6DD]/60 pb-2">
          <span className="text-slate-500 font-medium">Consent Email:</span>
          <span className={`inline-flex items-center gap-1.5 font-medium ${emailSent ? "text-emerald-700" : "text-amber-700"}`}>
            <span className={`w-2 h-2 rounded-full ${emailSent ? "bg-emerald-500" : "bg-amber-500"}`} />
            {emailSent ? "Sent to guardian email" : "Delivery pending — admin can resend"}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-medium">Consent Link Expires:</span>
          <span className="text-[#2B1B24] font-medium">{expiresFormatted}</span>
        </div>
      </div>

      <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-4 text-xs text-rose-900 text-left leading-relaxed">
        <strong>Next Step:</strong> A secure consent link has been emailed to the parent or guardian&apos;s email address. The parent/guardian must open that link, review the programme scope, and submit Part 6 consent before enrolment can be approved.
      </div>

      {response.guardianConsentPagePath && (
        <div className="pt-2">
          <p className="text-xs text-slate-500 mb-3 font-mono">
            [DEV MODE PREVIEW LINK]
          </p>
          <Button
            href={response.guardianConsentPagePath}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            Open Guardian Consent Form (Dev Preview)
          </Button>
        </div>
      )}
    </div>
  );
}
