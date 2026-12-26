/**
 * ফাইল: components/auth/ChangePasswordForm.tsx
 * বিবরণ: ক্লায়েন্ট কম্পোনেন্ট যা প্রথম লগইনে পাসওয়ার্ড পরিবর্তনের ফর্ম পরিচালনা করে।
 */
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function ChangePasswordForm() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // পাসওয়ার্ড পরিবর্তন ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (newPassword === currentPassword) {
      setError("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error === "INVALID_CREDENTIALS"
            ? "Current password is incorrect."
            : "Failed to update password. Please try again."
        );
        setLoading(false);
        return;
      }

      const data = await res.json();
      const user = data.user;

      // সফলভাবে পরিবর্তনের পর রোল অনুযায়ী রিডাইরেক্ট
      if (user?.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full">
      {error && (
        <div className="p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[10px]">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          Current Password
        </label>
        <input
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          New Password (min 8 characters)
        </label>
        <input
          type="password"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          Confirm New Password
        </label>
        <input
          type="password"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm transition-all"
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
        {loading ? "Updating Password..." : "Update Password"}
      </Button>
    </form>
  );
}
