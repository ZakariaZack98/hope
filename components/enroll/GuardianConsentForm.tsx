"use client";

import React, { useState } from "react";
import { GuardianConsentResponse } from "@/lib/enrollments/types";
import { FormField, inputClassName } from "./StudentFormSections";
import Button from "@/components/ui/Button";

export interface GuardianConsentFormProps {
  enrollmentId: string;
  token: string;
}

/**
 * Guardian Consent Form (Part 6) for HOPE by AFF Enrolment.
 */
export default function GuardianConsentForm({ enrollmentId, token }: GuardianConsentFormProps) {
  const [consents, setConsents] = useState({
    enrolmentAndPracticals: false,
    safeguardingAndSafetySharing: false,
    medicalCampVolunteering: false,
    under18GynaecologistConsultation: false,
    certificateAndNonClinicalScope: false,
  });

  const [guardianName, setGuardianName] = useState("");
  const [consentDate, setConsentDate] = useState(new Date().toISOString().split("T")[0]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successResponse, setSuccessResponse] = useState<GuardianConsentResponse | null>(null);

  const allConsentsChecked =
    consents.enrolmentAndPracticals &&
    consents.safeguardingAndSafetySharing &&
    consents.medicalCampVolunteering &&
    consents.under18GynaecologistConsultation &&
    consents.certificateAndNonClinicalScope;

  const isFormValid = allConsentsChecked && guardianName.trim().length >= 2 && Boolean(consentDate);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/enrollments/${enrollmentId}/guardian-consent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          consents,
          guardianName: guardianName.trim(),
          consentDate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401 || data.error === "INVALID_TOKEN") {
          setErrorMessage("Invalid or expired consent security token. Please request a new link.");
        } else if (res.status === 409 || data.error === "ALREADY_CONSENTED") {
          setErrorMessage("Consent has already been successfully submitted for this enrolment.");
        } else if (res.status === 410 || data.error === "LINK_EXPIRED") {
          setErrorMessage("This consent verification link has expired.");
        } else if (data.error === "VALIDATION_ERROR" && data.fieldErrors) {
          setErrorMessage("Please ensure all required fields and consent checkboxes are completed.");
        } else {
          setErrorMessage(data.error || "Failed to submit consent. Please try again.");
        }
        setIsSubmitting(false);
        return;
      }

      setSuccessResponse(data);
    } catch {
      setErrorMessage("Network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successResponse) {
    return (
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(42,27,36,0.06)] text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-serif">
          ✓
        </div>
        <div className="space-y-2">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold tracking-wide uppercase">
            Consent Confirmed & Completed
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2B1B24]">
            Thank You, {successResponse.guardianName}
          </h2>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Guardian consent has been securely recorded for this enrolment. The student&apos;s registration is now fully active.
          </p>
        </div>

        <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 text-xs text-slate-500 space-y-1">
          <p>Consented on: <span className="font-medium text-[#2B1B24]">{successResponse.consentDate}</span></p>
          <p>Timestamp: <span className="font-medium text-[#2B1B24]">{successResponse.consentedAt ? new Date(successResponse.consentedAt).toLocaleString() : "N/A"}</span></p>
        </div>
      </div>
    );
  }

  const consentItems = [
    {
      key: "enrolmentAndPracticals" as const,
      label: "I consent to my daughter or ward enrolling in the HOPE by AFF course, including the practical trainings.",
    },
    {
      key: "safeguardingAndSafetySharing" as const,
      label: "I consent to the course safeguarding arrangements, including sharing information when needed to protect her safety.",
    },
    {
      key: "medicalCampVolunteering" as const,
      label: "I consent to her attending and volunteering at an AFF free medical camp under a named AFF supervisor.",
    },
    {
      key: "under8GynaecologistConsultation" as const, // wait, let's make sure key matches schema: under18GynaecologistConsultation
      keyFixed: "under18GynaecologistConsultation" as const,
      label: "I consent to her receiving free gynaecologist consultation while she is under 18.",
    },
    {
      key: "certificateAndNonClinicalScope" as const,
      label: "I understand that the Health Ambassador certificate recognises course completion only. It is not a medical or first-aid licence, and participants do not diagnose or advise on treatment.",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMessage && (
        <div className="bg-rose-50 border border-rose-200 text-[#8E1245] p-4 rounded-xl text-sm font-medium" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(42,27,36,0.03)] space-y-6">
        <h3 className="text-lg font-serif font-semibold text-[#2B1B24] border-b border-[#E6D6DD]/60 pb-3">
          Required Guardian Consent Statements
        </h3>

        <div className="space-y-4">
          {consentItems.map((item, index) => {
            const actualKey = item.keyFixed || item.key;
            return (
              <label
                key={actualKey}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#FFF9FB]/60 border border-[#E6D6DD]/80 hover:border-[#8E1245]/40 transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={consents[actualKey]}
                  onChange={(e) =>
                    setConsents({
                      ...consents,
                      [actualKey]: e.target.checked,
                    })
                  }
                  className="mt-1 w-4 h-4 accent-[#8E1245] shrink-0 rounded cursor-pointer"
                />
                <span className="text-sm text-[#2B1B24] leading-relaxed">
                  <strong className="text-[#8E1245] mr-1">0{index + 1}.</strong> {item.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(42,27,36,0.03)] space-y-5">
        <h3 className="text-lg font-serif font-semibold text-[#2B1B24] border-b border-[#E6D6DD]/60 pb-3">
          Guardian Verification & Date
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Parent / Guardian Full Name" required>
            <input
              type="text"
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              placeholder="e.g. Amina Begum"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Consent Date" required>
            <input
              type="date"
              value={consentDate}
              onChange={(e) => setConsentDate(e.target.value)}
              className={inputClassName}
            />
          </FormField>
        </div>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={!isFormValid || isSubmitting}
        >
          {isSubmitting ? "Submitting Consent..." : "Approve & Submit Guardian Consent"}
        </Button>
      </div>
    </form>
  );
}
