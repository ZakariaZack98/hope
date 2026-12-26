/**
 * ফাইল: app/login/page.tsx
 * বিবরণ: সার্ভার কম্পোনেন্ট যা লগইন পেজ এবং LoginForm রেন্ডার করে।
 */
import React, { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign In — HOPE Program",
  description: "Sign in to your HOPE account",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#FFF9FB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#E6D6DD] rounded-2xl shadow-[0_10px_30px_rgba(142,18,69,0.06)] p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#2B1B24] tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm text-[#2B1B24]/60 mt-1">
            Sign in to access your HOPE dashboard
          </p>
        </div>
        <Suspense fallback={<div className="text-center text-sm text-[#2B1B24]/60">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
