/**
 * ফাইল: components/auth/ResetPasswordForm.tsx
 * বিবরণ: ৬-ডিজিট OTP ও নতুন পাসওয়ার্ড সাবমিট করার ক্লায়েন্ট ফর্ম।
 */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import { formatApiError } from "@/components/admin/formatApiError";

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Enter the 6-digit numeric verification code.");
      return;
    }
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.trim(),
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not reset password."));
        return;
      }
      setDone(true);
    } catch {
      setError("Network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <div role="status" className="p-4 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-[10px]">
          Password updated successfully. All previous sessions have been invalidated.
        </div>
        <Button href="/login" variant="primary" size="lg" shape="rounded" className="w-full justify-center">
          Sign In with New Password
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      {error && (
        <div role="alert" className="p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[10px]">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="reset-email" className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          Email Address
        </label>
        <input
          id="reset-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] text-sm focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245]"
        />
      </div>

      <div>
        <label htmlFor="reset-otp" className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          6-Digit Code
        </label>
        <input
          id="reset-otp"
          type="text"
          inputMode="numeric"
          maxLength={6}
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="123456"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] font-mono tracking-widest text-sm focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245]"
        />
      </div>

      <div>
        <label htmlFor="reset-new-pw" className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          New Password (min 8 chars)
        </label>
        <input
          id="reset-new-pw"
          type="password"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] text-sm focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245]"
        />
      </div>

      <div>
        <label htmlFor="reset-confirm-pw" className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          Confirm New Password
        </label>
        <input
          id="reset-confirm-pw"
          type="password"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] text-sm focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245]"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        shape="rounded"
        className="w-full justify-center"
        disabled={loading}
      >
        {loading ? "Updating password..." : "Reset Password"}
      </Button>

      <div className="flex items-center justify-between text-xs pt-2 border-t border-[#E6D6DD]">
        <Link href="/forgot-password" className="text-[#8E1245] font-semibold hover:underline">
          Request new code
        </Link>
        <Link href="/login" className="text-slate-600 hover:text-[#2B1B24]">
          Back to Sign In
        </Link>
      </div>
    </form>
  );
}
