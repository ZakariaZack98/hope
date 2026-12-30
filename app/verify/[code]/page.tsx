/**
 * ফাইল: app/verify/[code]/page.tsx
 * বিবরণ: পাবলিক সার্টিফিকেট ভেরিফিকেশন রেজাল্ট পেজ (সর্বনিম্ন নন-PII, সার্চ ইঞ্জিনে ইনডেক্স নিষিদ্ধ)।
 */
import type { Metadata } from "next";
import Pill from "@/components/ui/Pill";
import CertificateVerifyClient from "@/components/certificates/CertificateVerifyClient";
import { verifyCertificateByCode } from "@/lib/certificates/service";

export const metadata: Metadata = {
  title: "Certificate Verification | HOPE by AFF",
  robots: { index: false, follow: false },
};

interface VerifyCodePageProps {
  params: Promise<{ code: string }>;
}

export default async function VerifyCertificateCodePage({ params }: VerifyCodePageProps) {
  const { code } = await params;
  const normalized = code.trim().toUpperCase();
  const result = await verifyCertificateByCode(normalized);

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center space-y-3">
          <Pill variant="badge" size="md">
            Public Verification
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            Certificate Verification
          </h1>
          <p className="text-sm text-slate-600">
            Verified minimal record for HOPE by AFF Health Ambassador completion.
          </p>
        </header>

        <CertificateVerifyClient
          initialCode={normalized}
          initialResult={result}
          initialNotFound={!result}
        />
      </div>
    </main>
  );
}
