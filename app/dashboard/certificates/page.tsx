/**
 * ফাইল: app/dashboard/certificates/page.tsx
 * বিবরণ: স্টুডেন্টের নিজস্ব সার্টিফিকেট সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import StudentNav from "@/components/student/StudentNav";
import StudentCertificatesClient from "@/components/student/StudentCertificatesClient";

export default async function StudentCertificatesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard/certificates");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "STUDENT") {
    redirect(user.role === "ADMIN" ? "/admin" : "/");
  }

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="space-y-2 print:hidden">
          <Pill variant="badge" size="sm">
            Student Portal · Certificates
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            My Certificates
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            View, print, or share a verification link for your Health Ambassador completion certificate.
          </p>
        </header>

        <div className="print:hidden">
          <StudentNav />
        </div>

        <StudentCertificatesClient />
      </div>
    </main>
  );
}
