/**
 * ফাইল: components/auth/LoginForm.tsx
 * বিবরণ: ক্লায়েন্ট কম্পোনেন্ট যা লগইন ফর্ম রেন্ডার করে এবং API কল হ্যান্ডেল করে।
 */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";

/** কেবল নিরাপদ রিলেটিভ অ্যাপ পাথ অনুমোদন করে (প্রোটোকল-রিলেটিভ বা বাইরের স্কিম ব্লক করে) */
function getSafeRedirectPath(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(trimmed)
  ) {
    return null;
  }
  try {
    const parsed = new URL(trimmed, "http://localhost");
    if (parsed.origin !== "http://localhost") return null;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 429) {
        setError("Too many login attempts. Please try again later.");
        setLoading(false);
        return;
      }

      if (res.status === 401) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }

      if (!res.ok) {
        setError("Sign-in failed due to a server error. Please try again.");
        setLoading(false);
        return;
      }

      const data = await res.json();
      const user = data.user;

      // পাসওয়ার্ড পরিবর্তন বাধ্যতামূলক হলে
      if (user?.mustChangePassword) {
        router.push("/change-password");
        router.refresh();
        return;
      }

      const safeNext = getSafeRedirectPath(nextParam);
      if (safeNext) {
        router.push(safeNext);
        router.refresh();
        return;
      }

      // রোল অনুযায়ী রিডাইরেক্ট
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
          Email Address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#2B1B24]/70 mb-1.5">
          Password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full px-4 py-3 rounded-[10px] border border-[#E6D6DD] bg-white text-[#2B1B24] placeholder-[#2B1B24]/40 focus:outline-none focus:ring-2 focus:ring-[#8E1245]/20 focus:border-[#8E1245] text-sm transition-all"
        />
      </div>

      <div className="flex justify-end -mt-2">
        <Link
          href="/forgot-password"
          className="text-xs font-semibold text-[#8E1245] hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        shape="rounded"
        className="w-full justify-center"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  );
}
