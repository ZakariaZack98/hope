/**
 * ফাইল: app/reset-password/page.tsx
 * বিবরণ: ৬-ডিজিট OTP দিয়ে নতুন পাসওয়ার্ড সেট করার সার্ভার কম্পোনেন্ট পেজ (সার্চ ইঞ্জিনে ইনডেক্স নিষিদ্ধ)।
 */
import { Suspense } from "react";
import type { Metadata } from "next";
import Pill from "@/components/ui/Pill";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | HOPE by AFF",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen bg-[#FFF9FB] flex items-center justify-center px-4 pt-24 pb-16">
      <div className="w-full max-w-md bg-white border border-[#E6D6DD] rounded-2xl p-6 sm:p-8 shadow-[0_10px_30px_rgba(42,27,36,0.06)] space-y-6">
        <header className="text-center space-y-2">
          <Pill variant="badge" size="sm">Account Recovery</Pill>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B24]">
            Reset Password
          </h1>
          <p className="text-sm text-slate-600">
            Enter your email, the 6-digit code sent to you, and your new password.
          </p>
        </header>

        <Suspense fallback={<p className="text-sm text-slate-500 text-center">Loading form...</p>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </main>
  );
}
