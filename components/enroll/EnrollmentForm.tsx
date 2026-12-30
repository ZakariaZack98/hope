"use client";

import React, { useState } from "react";
import type { CreateEnrollmentInput } from "@/lib/enrollments/schemas";
import {
  parseDateInput,
  calculateAgeFromDob,
  normalizeBangladeshiPhone,
} from "@/lib/enrollments/formatters";

function formatTodayDDMMYYYY(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function autoFormatDDMMYYYY(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
import { CreateEnrollmentResponse } from "@/lib/enrollments/types";
import { FormSection, FormField, getInputClassName, DatePickerInput } from "./StudentFormSections";
import EnrollmentConfirmation from "./EnrollmentConfirmation";
import Button from "@/components/ui/Button";

export interface EnrollmentFormProps {
  defaultApplyForSponsoredSeat?: boolean;
}

/**
 * Multi-step student enrollment form for HOPE by AFF (Parts 1-5).
 */
export default function EnrollmentForm({
  defaultApplyForSponsoredSeat = false,
}: EnrollmentFormProps) {
  const [formData, setFormData] = useState<CreateEnrollmentInput>({
    applyForSponsoredSeat: defaultApplyForSponsoredSeat,
    student: {
      fullName: "",
      dateOfBirth: "",
      age: 13,
      schoolName: "",
      classGrade: 8,
    },
    guardian: {
      fullName: "",
      relationship: "",
      contactNumber: "",
      email: "",
      residentialAddressArea: "",
    },
    emergencyContact: {
      isDifferentFromGuardian: false,
      name: "",
      contactNumber: "",
    },
    consultationSupport: {
      accompanyingPreference: "parent",
      accessibilityMedicalSafeguardingNotes: "",
    },
    studentAgreement: {
      voluntaryJoin: true,
      understandsRoleAndCertificate: true,
      whatsappOtp: {
        method: "whatsapp_otp",
        phoneE164: "",
      },
      agreementDate: formatTodayDDMMYYYY(),
    },
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdResponse, setCreatedResponse] = useState<CreateEnrollmentResponse | null>(null);

  // Clear a single field's error message as soon as the user edits it
  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  // Auto-calculate age when date of birth changes (DD/MM/YYYY)
  const handleDobValueChange = (dob: string) => {
    clearFieldError("student.dateOfBirth");
    setFormData((prev) => ({
      ...prev,
      student: { ...prev.student, dateOfBirth: dob },
    }));

    const parsedDob = dob.length === 10 ? parseDateInput(dob) : null;
    if (parsedDob) {
      const calculatedAge = calculateAgeFromDob(parsedDob.date);
      if (!isNaN(calculatedAge) && calculatedAge >= 11 && calculatedAge <= 19) {
        clearFieldError("student.age");
        setFormData((prev) => ({
          ...prev,
          student: { ...prev.student, age: calculatedAge },
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setGeneralError(null);

    // Client-side immediate guards for DOB/age mismatch & duplicate emergency phone
    const localErrors: Record<string, string[]> = {};
    const parsedDob = parseDateInput(formData.student.dateOfBirth);
    if (parsedDob) {
      const expectedAge = calculateAgeFromDob(parsedDob.date);
      if (expectedAge !== formData.student.age) {
        localErrors["student.age"] = [
          `Age (${formData.student.age}) does not match date of birth (expected ${expectedAge})`,
        ];
      }
    }
    if (formData.emergencyContact.isDifferentFromGuardian && formData.emergencyContact.contactNumber) {
      const emergencyNorm = normalizeBangladeshiPhone(formData.emergencyContact.contactNumber);
      const guardianNorm = normalizeBangladeshiPhone(formData.guardian.contactNumber);
      const studentNorm = normalizeBangladeshiPhone(formData.studentAgreement.whatsappOtp.phoneE164);
      if (emergencyNorm && guardianNorm && emergencyNorm === guardianNorm) {
        localErrors["emergencyContact.contactNumber"] = [
          "Emergency contact number cannot be the same as the guardian contact number",
        ];
      } else if (emergencyNorm && studentNorm && emergencyNorm === studentNorm) {
        localErrors["emergencyContact.contactNumber"] = [
          "Emergency contact number cannot be the same as the student WhatsApp number",
        ];
      }
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setGeneralError("Please correct the highlighted errors below.");
      setIsSubmitting(false);
      requestAnimationFrame(() => {
        const firstErrorEl = document.querySelector('[data-field-error="true"]');
        if (firstErrorEl) {
          firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      return;
    }

    // Omit empty emergency contact fields when not using a separate contact
    const payload: CreateEnrollmentInput = {
      ...formData,
      emergencyContact: formData.emergencyContact.isDifferentFromGuardian
        ? formData.emergencyContact
        : { isDifferentFromGuardian: false },
    };

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error === "VALIDATION_ERROR" && data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          setGeneralError("Please correct the highlighted errors below.");
          // Scroll smoothly to the first invalid field after render
          requestAnimationFrame(() => {
            const firstErrorEl = document.querySelector('[data-field-error="true"]');
            if (firstErrorEl) {
              firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          });
        } else {
          setGeneralError(data.error || "Failed to submit enrolment. Please try again.");
        }
        setIsSubmitting(false);
        return;
      }

      setCreatedResponse(data);
    } catch {
      setGeneralError("Network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (createdResponse) {
    return <EnrollmentConfirmation response={createdResponse} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {generalError && (
        <div className="bg-rose-50 border-2 border-red-500 text-red-800 p-4 rounded-xl text-sm font-medium flex items-center gap-2 shadow-sm" role="alert">
          <span className="text-red-600 font-bold" aria-hidden="true">⚠</span>
          <span>{generalError}</span>
        </div>
      )}

      {/* Part 1: Student Details */}
      <FormSection
        stepNumber={1}
        title="Student Details"
        description="Provide accurate personal and academic details for the student participant (Classes 8–9)."
      >
        <FormField label="Full Name" required error={fieldErrors["student.fullName"]?.[0]}>
          <input
            type="text"
            value={formData.student.fullName}
            onChange={(e) =>
              setFormData({
                ...formData,
                student: { ...formData.student, fullName: e.target.value },
              })
            }
            placeholder="e.g. Fatima Zahra"
            className={getInputClassName(Boolean(fieldErrors["student.fullName"]?.[0]))}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Date of Birth (DD/MM/YYYY)" required error={fieldErrors["student.dateOfBirth"]?.[0]}>
            <DatePickerInput
              value={formData.student.dateOfBirth}
              onChange={handleDobValueChange}
              hasError={Boolean(fieldErrors["student.dateOfBirth"]?.[0])}
              max={new Date().toISOString().split("T")[0]}
            />
          </FormField>

          <FormField label="Age (11–19)" required error={fieldErrors["student.age"]?.[0]}>
            <input
              type="number"
              min={11}
              max={19}
              value={formData.student.age}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  student: { ...formData.student, age: parseInt(e.target.value) || 0 },
                })
              }
              className={getInputClassName(Boolean(fieldErrors["student.age"]?.[0]))}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="School Name" required error={fieldErrors["student.schoolName"]?.[0]}>
            <input
              type="text"
              value={formData.student.schoolName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  student: { ...formData.student, schoolName: e.target.value },
                })
              }
              placeholder="e.g. Al-Noor Secondary School"
              className={getInputClassName(Boolean(fieldErrors["student.schoolName"]?.[0]))}
            />
          </FormField>

          <FormField label="Class / Grade" required error={fieldErrors["student.classGrade"]?.[0]}>
            <div className={`flex gap-6 items-center h-10 px-3 rounded-[10px] ${fieldErrors["student.classGrade"]?.[0] ? "border-2 border-red-600 bg-rose-50/40" : "border border-[#E6D6DD] bg-white"}`}>
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-[#2B1B24]">
                <input
                  type="radio"
                  name="classGrade"
                  checked={formData.student.classGrade === 8}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      student: { ...formData.student, classGrade: 8 },
                    })
                  }
                  className="accent-[#8E1245]"
                />
                Grade 8
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-[#2B1B24]">
                <input
                  type="radio"
                  name="classGrade"
                  checked={formData.student.classGrade === 9}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      student: { ...formData.student, classGrade: 9 },
                    })
                  }
                  className="accent-[#8E1245]"
                />
                Grade 9
              </label>
            </div>
          </FormField>
        </div>
      </FormSection>

      {/* Part 2: Parent / Guardian Details */}
      <FormSection
        stepNumber={2}
        title="Parent / Guardian Details"
        description="Contact information for the responsible parent or legal guardian."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Guardian Full Name" required error={fieldErrors["guardian.fullName"]?.[0]}>
            <input
              type="text"
              value={formData.guardian.fullName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  guardian: { ...formData.guardian, fullName: e.target.value },
                })
              }
              placeholder="e.g. Amina Begum"
              className={getInputClassName(Boolean(fieldErrors["guardian.fullName"]?.[0]))}
            />
          </FormField>

          <FormField label="Relationship to Student" required error={fieldErrors["guardian.relationship"]?.[0]}>
            <input
              type="text"
              value={formData.guardian.relationship}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  guardian: { ...formData.guardian, relationship: e.target.value },
                })
              }
              placeholder="e.g. Mother / Legal Guardian"
              className={getInputClassName(Boolean(fieldErrors["guardian.relationship"]?.[0]))}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="WhatsApp / Contact Number"
            required
            hint="Used for consent dispatch and official communications"
            error={fieldErrors["guardian.contactNumber"]?.[0]}
          >
            <input
              type="tel"
              value={formData.guardian.contactNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  guardian: { ...formData.guardian, contactNumber: e.target.value },
                })
              }
              placeholder="01712345678 or +8801712345678"
              className={getInputClassName(Boolean(fieldErrors["guardian.contactNumber"]?.[0]))}
            />
          </FormField>

          <FormField label="Email Address" required error={fieldErrors["guardian.email"]?.[0]}>
            <input
              type="email"
              value={formData.guardian.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  guardian: { ...formData.guardian, email: e.target.value },
                })
              }
              placeholder="guardian@example.com"
              className={getInputClassName(Boolean(fieldErrors["guardian.email"]?.[0]))}
            />
          </FormField>
        </div>

        <FormField label="Residential Address / Area" required error={fieldErrors["guardian.residentialAddressArea"]?.[0]}>
          <input
            type="text"
            value={formData.guardian.residentialAddressArea}
            onChange={(e) =>
              setFormData({
                ...formData,
                guardian: { ...formData.guardian, residentialAddressArea: e.target.value },
              })
            }
            placeholder="e.g. Gulshan-e-Iqbal, Block 4, City"
            className={getInputClassName(Boolean(fieldErrors["guardian.residentialAddressArea"]?.[0]))}
          />
        </FormField>
      </FormSection>

      {/* Part 3: Emergency Contact */}
      <FormSection
        stepNumber={3}
        title="Emergency Contact"
        description="Alternative contact in case parent/guardian is unreachable during sessions."
      >
        <div className="flex items-center gap-3 py-1">
          <input
            type="checkbox"
            id="isDifferent"
            checked={formData.emergencyContact.isDifferentFromGuardian}
            onChange={(e) =>
              setFormData({
                ...formData,
                emergencyContact: {
                  ...formData.emergencyContact,
                  isDifferentFromGuardian: e.target.checked,
                },
              })
            }
            className="w-4 h-4 accent-[#8E1245] rounded cursor-pointer"
          />
          <label htmlFor="isDifferent" className="text-sm font-medium text-[#2B1B24] cursor-pointer">
            Emergency contact is different from parent/guardian
          </label>
        </div>

        {formData.emergencyContact.isDifferentFromGuardian && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <FormField label="Emergency Contact Name" required error={fieldErrors["emergencyContact.name"]?.[0]}>
              <input
                type="text"
                value={formData.emergencyContact.name || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    emergencyContact: { ...formData.emergencyContact, name: e.target.value },
                  })
                }
                placeholder="Full Name"
                className={getInputClassName(Boolean(fieldErrors["emergencyContact.name"]?.[0]))}
              />
            </FormField>

            <FormField label="Emergency Contact Number" required error={fieldErrors["emergencyContact.contactNumber"]?.[0]}>
              <input
                type="tel"
                value={formData.emergencyContact.contactNumber || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    emergencyContact: { ...formData.emergencyContact, contactNumber: e.target.value },
                  })
                }
                placeholder="01812345678 or +8801812345678"
                className={getInputClassName(Boolean(fieldErrors["emergencyContact.contactNumber"]?.[0]))}
              />
            </FormField>
          </div>
        )}
      </FormSection>

      {/* Part 4: Consultation and Support */}
      <FormSection
        stepNumber={4}
        title="Consultation & Support Preferences"
        description="Preferences for practical sessions and clinical guidance support."
      >
        <FormField label="Accompanying Preference for Practical Sessions" required error={fieldErrors["consultationSupport.accompanyingPreference"]?.[0]}>
          <div className={`space-y-2 p-3 rounded-[10px] ${fieldErrors["consultationSupport.accompanyingPreference"]?.[0] ? "border-2 border-red-600 bg-rose-50/40" : ""}`}>
            {[
              { id: "parent", label: "Parent / Legal Guardian" },
              { id: "guardian", label: "Designated Adult Guardian" },
              { id: "female_attendant", label: "Female Medical Attendant" },
            ].map((opt) => (
              <label key={opt.id} className="flex items-center gap-3 cursor-pointer text-sm font-medium text-[#2B1B24]">
                <input
                  type="radio"
                  name="accompanyingPreference"
                  checked={formData.consultationSupport.accompanyingPreference === opt.id}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      consultationSupport: {
                        ...formData.consultationSupport,
                        accompanyingPreference: opt.id as any,
                      },
                    })
                  }
                  className="accent-[#8E1245]"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </FormField>

        <FormField
          label="Accessibility, Medical & Safeguarding Notes (Optional)"
          hint="Strictly confidential. Used solely by clinical and safeguarding leads."
          error={fieldErrors["consultationSupport.accessibilityMedicalSafeguardingNotes"]?.[0]}
        >
          <textarea
            rows={3}
            value={formData.consultationSupport.accessibilityMedicalSafeguardingNotes || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                consultationSupport: {
                  ...formData.consultationSupport,
                  accessibilityMedicalSafeguardingNotes: e.target.value,
                },
              })
            }
            placeholder="Any specific accessibility needs or medical context..."
            className={`${getInputClassName(Boolean(fieldErrors["consultationSupport.accessibilityMedicalSafeguardingNotes"]?.[0]))} py-2`}
          />
          <p className="text-[11px] text-rose-800/80 mt-1 font-mono">
            🔒 Note: This information is strictly confidential and never shown publicly.
          </p>
        </FormField>
      </FormSection>

      {/* Part 5: Student Agreement & Verification */}
      <FormSection
        stepNumber={5}
        title="Student Agreement & Verification"
        description="Confirm student commitment and WhatsApp OTP verification contact."
      >
        <div className="space-y-3 pt-1">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.studentAgreement.voluntaryJoin}
              disabled
              className="mt-0.5 accent-[#8E1245] rounded"
            />
            <span className="text-sm text-[#2B1B24]">
              I voluntarily wish to join the HOPE by AFF 16-week fertility literacy programme.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.studentAgreement.understandsRoleAndCertificate}
              disabled
              className="mt-0.5 accent-[#8E1245] rounded"
            />
            <span className="text-sm text-[#2B1B24]">
              I understand the educational scope of the programme, our role to &ldquo;Educate and refer, never diagnose&rdquo;, and certificate requirements.
            </span>
          </label>
        </div>

        <div className="pt-2">
          <FormField
            label="Student WhatsApp Phone Number (for OTP verification)"
            required
            hint="WhatsApp verification by OTP instead of signature"
            error={fieldErrors["studentAgreement.whatsappOtp.phoneE164"]?.[0]}
          >
            <input
              type="tel"
              value={formData.studentAgreement.whatsappOtp.phoneE164}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  studentAgreement: {
                    ...formData.studentAgreement,
                    whatsappOtp: {
                      ...formData.studentAgreement.whatsappOtp,
                      phoneE164: e.target.value,
                    },
                  },
                })
              }
              placeholder="01712345678 or +8801712345678"
              className={getInputClassName(Boolean(fieldErrors["studentAgreement.whatsappOtp.phoneE164"]?.[0]))}
            />
          </FormField>
        </div>

        <FormField label="Agreement Date (DD/MM/YYYY)" required error={fieldErrors["studentAgreement.agreementDate"]?.[0]}>
          <DatePickerInput
            value={formData.studentAgreement.agreementDate}
            onChange={(val) => {
              clearFieldError("studentAgreement.agreementDate");
              setFormData({
                ...formData,
                studentAgreement: {
                  ...formData.studentAgreement,
                  agreementDate: val,
                },
              });
            }}
            hasError={Boolean(fieldErrors["studentAgreement.agreementDate"]?.[0])}
          />
        </FormField>

        <div className="bg-[#FFF9FB] border border-[#E6D6DD] rounded-xl p-4 text-xs text-[#2B1B24] leading-relaxed">
          <strong>Notice:</strong> After completing registration, a consent link will be sent to the parent/guardian WhatsApp number for Part 6 consent.
        </div>
      </FormSection>

      {/* Sponsored Seat Request */}
      <div className="bg-white border border-[#E6D6DD] rounded-2xl p-5 sm:p-6 shadow-[0_4px_20px_rgba(42,27,36,0.03)]">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.applyForSponsoredSeat}
            onChange={(e) =>
              setFormData({
                ...formData,
                applyForSponsoredSeat: e.target.checked,
              })
            }
            className="mt-0.5 w-4 h-4 accent-[#8E1245] rounded cursor-pointer shrink-0"
          />
          <span className="space-y-0.5">
            <span className="block text-sm font-semibold text-[#2B1B24]">
              Apply for sponsored seat
            </span>
            <span className="block text-xs text-slate-500">
              Request a 100% fee-covered sponsored seat for this batch. Leave unchecked for standard enrolment.
            </span>
          </span>
        </label>
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting Enrolment..." : "Submit Enrolment Application"}
        </Button>
      </div>
    </form>
  );
}
