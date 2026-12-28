/**
 * ফাইল: app/verify/page.tsx
 * বিবরণ: পাবলিক সার্টিফিকেট ভেরিফিকেশন সার্চ পেজ (সার্চ ইঞ্জিনে ইনডেক্স নিষিদ্ধ)।
 */
import type { Metadata } from "next";
import Pill from "@/components/ui/Pill";
import CertificateVerifyClient from "@/components/certificates/CertificateVerifyClient";

export const metadata: Metadata = {
  title: "Verify Certificate | HOPE by AFF",
  robots: { index: false, follow: false },
};

export default function VerifyCertificateIndexPage() {
  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center space-y-3">
          <Pill variant="badge" size="md">
            Public Verification
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            Verify a Certificate
          </h1>
          <p className="text-sm text-slate-600">
            Enter a HOPE by AFF Health Ambassador verification code to confirm its authenticity.
          </p>
        </header>

        <CertificateVerifyClient />
      </div>
    </main>
  );
}
