/**
 * ফাইল: components/auth/ForgotPasswordForm.tsx
 * বিবরণ: পাসওয়ার্ড রিসেট ৬-ডিজিট OTP অনুরোধের ফর্ম (অ্যান্টি-এনুমারেশন মেসেজসহ)।
 */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { formatApiError } from "@/components/admin/formatApiError";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(formatApiError(data, "Could not request verification code."));
        return;
      }
      setSuccessMsg(
        data.message ||
          "If an active account matches that email, a 6-digit verification code has been sent."
      );
    } catch {
      setError("Network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 w-full">
      {error && (
        <div role="alert" className="p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[10px]">
          {error}
        </div>
      )}

      {successMsg ? (
        <div className="space-y-4">
          <div role="status" className="p-4 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-[10px]">
            {successMsg}
          </div>
          <Button
            href={`/reset-password?email=${encodeURIComponent(email.trim().toLowerCase())}`}
            variant="primary"
            size="lg"
            shape="rounded"
            className="w-full justify-center"
          >
            Enter Verification Code
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="forgot-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm"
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
            {loading ? "Sending code..." : "Send Reset Code"}
          </Button>
        </form>
      )}

      <div className="flex items-center justify-between text-xs pt-2 border-t border-[#E6D6DD]">
        <Link href="/login" className="text-slate-600 hover:text-[#2B1B24]">
          ← Back to Sign In
        </Link>
        <Link href="/reset-password" className="font-semibold text-[#8E1245] hover:underline">
          Already have a code?
        </Link>
      </div>
    </div>
  );
}
