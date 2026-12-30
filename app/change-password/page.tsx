/**
 * ফাইল: app/change-password/page.tsx
 * বিবরণ: সার্ভার কম্পোনেন্ট যা পাসওয়ার্ড পরিবর্তনের পেজ রেন্ডার করে।
 */
import React from "react";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";

export const metadata = {
  title: "Change Password — HOPE Program",
  description: "Rotate your initial password for security",
  robots: { index: false, follow: false },
};

export default function ChangePasswordPage() {
  return (
    <main className="min-h-screen bg-[#FFF9FB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#E6D6DD] rounded-2xl shadow-[0_10px_30px_rgba(142,18,69,0.06)] p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-[#2B1B24] tracking-tight">
            Security Password Update
          </h1>
          <p className="text-sm text-[#2B1B24]/60 mt-1">
            For your security, please update your temporary password before accessing the HOPE platform.
          </p>
        </div>
        <ChangePasswordForm />
      </div>
    </main>
  );
}
