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
    <div className="space-y-1.5" data-field-error={error ? "true" : undefined}>
      <label className={`block text-sm font-medium ${error ? "text-red-700" : "text-[#2B1B24]"}`}>
        {label} {required && <span className="text-[#8E1245]">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      {children}
      {error && (
        <p className="text-xs text-red-600 font-semibold mt-1 flex items-center gap-1" role="alert">
          <span aria-hidden="true">⚠</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export const inputClassName =
  "w-full px-4 py-2.5 bg-white border border-[#E6D6DD] rounded-[10px] text-[#2B1B24] placeholder-slate-400 focus:outline-none focus:border-[#8E1245] focus:ring-2 focus:ring-[#8E1245]/20 transition-all text-sm";

/**
 * Returns input CSS classes with a thicker red error border when hasError is true.
 */
export function getInputClassName(hasError?: boolean): string {
  if (hasError) {
    return "w-full px-4 py-2.5 bg-rose-50/40 border-2 border-red-600 rounded-[10px] text-[#2B1B24] placeholder-red-300 focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-500/25 transition-all text-sm";
  }
  return inputClassName;
}
