"use client";

import React from "react";

export interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  stepNumber?: number;
}

/**
 * Reusable card wrapper for enrollment form sections using fieldset/legend for accessibility.
 */
export function FormSection({ title, description, children, stepNumber }: FormSectionProps) {
  return (
    <fieldset className="bg-white border border-[#E6D6DD] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(42,27,36,0.03)] mb-6">
      <legend className="text-lg sm:text-xl font-serif font-semibold text-[#2B1B24] px-2 flex items-center gap-2">
        {stepNumber && (
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FFF2F6] text-[#8E1245] text-xs font-sans font-bold">
            {stepNumber}
          </span>
        )}
        <span>{title}</span>
      </legend>
      {description && (
        <p className="text-sm text-slate-600 mt-1 mb-6 px-2">{description}</p>
      )}
      <div className="space-y-5 mt-4">{children}</div>
    </fieldset>
  );
}

export interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

/**
 * Accessible field container with label, optional hint, and inline error message.
 */
export function FormField({ label, error, required, hint, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-[#2B1B24]">
        {label} {required && <span className="text-[#8E1245]">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      {children}
      {error && (
        <p className="text-xs text-red-600 font-semibold mt-1" role="alert">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

export const inputClassName =
  "w-full px-4 py-2.5 bg-white border border-[#E6D6DD] rounded-[10px] text-[#2B1B24] placeholder-slate-400 focus:outline-none focus:border-[#8E1245] focus:ring-2 focus:ring-[#8E1245]/20 transition-all text-sm";

/**
 * Returns input CSS classes with conditional red error border styling when hasError is true.
 */
export function getInputClassName(hasError?: boolean): string {
  if (hasError) {
    return "w-full px-4 py-2.5 bg-rose-50/30 border border-red-500 rounded-[10px] text-[#2B1B24] placeholder-slate-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-500/20 transition-all text-sm";
  }
  return inputClassName;
}

/**
 * Bangladeshi phone number placeholders and format helpers.
 */
export const bangladeshiPhonePlaceholders = {
  guardian: "e.g. +8801712345678 or 01712345678",
  emergency: "e.g. +8801712345678 or 01712345678",
  student: "e.g. +8801712345678",
};

/**
 * Bangladeshi Date format placeholder (DDMMYYYY).
 */
export const bangladeshiDatePlaceholder = "DDMMYYYY (e.g. 25122012)";

/**
 * Validates Bangladeshi phone number format.
 */
export function isValidBangladeshiPhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  return /^(?:\+8801|01)[3-9]\d{8}$/.test(cleaned);
}

/**
 * Validates that emergency contact number does not match guardian or student phone numbers.
 */
export function validatePhoneNumbersDiffer(
  emergencyNumber: string,
  guardianNumber: string,
  studentNumber: string
): string | null {
  if (!emergencyNumber || emergencyNumber.trim() === "") return null;

  const normalize = (num: string) => {
    const cleaned = num.replace(/\D/g, "");
    if (cleaned.startsWith("880")) return cleaned;
    if (cleaned.startsWith("0")) return "880" + cleaned.slice(1);
    return cleaned;
  };

  const emergencyNorm = normalize(emergencyNumber);
  const guardianNorm = normalize(guardianNumber);
  const studentNorm = normalize(studentNumber);

  if (guardianNorm && emergencyNorm === guardianNorm) {
    return "Emergency contact number cannot be the same as guardian's phone number.";
  }
  if (studentNorm && emergencyNorm === studentNorm) {
    return "Emergency contact number cannot be the same as student's phone number.";
  }
  return null;
}

/**
 * Calculates age from DDMMYYYY string.
 */
export function calculateAgeFromDDMMYYYY(dobStr: string): number | null {
  const digits = dobStr.replace(/\D/g, "");
  if (digits.length !== 8) return null;

  const dd = parseInt(digits.slice(0, 2), 10);
  const mm = parseInt(digits.slice(2, 4), 10);
  const yyyy = parseInt(digits.slice(4, 8), 10);

  const birthDate = new Date(yyyy, mm - 1, dd);
  if (
    birthDate.getFullYear() !== yyyy ||
    birthDate.getMonth() !== mm - 1 ||
    birthDate.getDate() !== dd ||
    birthDate >= new Date()
  ) {
    return null;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}


export interface DatePickerInputProps {
  value: string;
  onChange: (formattedDDMMYYYY: string) => void;
  hasError?: boolean;
  placeholder?: string;
  max?: string;
}

function autoFormatDDMMYYYY(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function toIsoDate(raw: string): string {
  const match = raw.trim().match(/^(\d{2})[\/\-]?(\d{2})[\/\-]?(\d{4})$/);
  if (!match) return "";
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function fromIsoDate(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "";
  return `${match[3]}/${match[2]}/${match[1]}`;
}

/**
 * Text date input in DD/MM/YYYY format paired with a native calendar picker button.
 */
export function DatePickerInput({
  value,
  onChange,
  hasError = false,
  placeholder = "DD/MM/YYYY",
  max,
}: DatePickerInputProps) {
  const dateInputRef = React.useRef<HTMLInputElement>(null);

  const openPicker = () => {
    const el = dateInputRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
        return;
      } catch {
        // Fallback to focus/click if showPicker is blocked by browser
      }
    }
    el.focus();
    el.click();
  };

  return (
    <div className="relative flex items-center">
      <input
        type="text"
        inputMode="numeric"
        maxLength={10}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(autoFormatDDMMYYYY(e.target.value))}
        className={`${getInputClassName(hasError)} pr-11`}
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label="Open calendar date picker"
        className="absolute right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-md text-[#8E1245] hover:bg-[#FFF2F6] transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </button>
      <input
        ref={dateInputRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        max={max}
        value={toIsoDate(value)}
        onChange={(e) => {
          const formatted = fromIsoDate(e.target.value);
          if (formatted) onChange(formatted);
        }}
        className="sr-only"
      />
    </div>
  );
}
