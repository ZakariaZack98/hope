import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import AdminNav from "@/components/admin/AdminNav";
import AdminEnrollmentsClient from "@/components/admin/AdminEnrollmentsClient";

export default async function AdminEnrollmentsPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login?next=/admin/enrollments");
  }
  // ডিফেন্স-ইন-ডেপথ: proxy.ts ছাড়াও সার্ভার কম্পোনেন্টে পাসওয়ার্ড পরিবর্তন বাধ্যতামূলক করা
  if (user.mustChangePassword) {
    redirect("/change-password");
  }
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Pill variant="badge" size="sm">
              Admin · Admissions &amp; Safeguarding
            </Pill>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
              Enrollment Queue
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Review student applications, verify dual consent (student assent + all 5 guardian consents), approve and provision student accounts, or manage soft-deactivations.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Signed in as <span className="font-semibold text-[#2B1B24]">{user.email}</span>
          </p>
        </header>

        <AdminNav />

        <AdminEnrollmentsClient />
      </div>
    </main>
  );
}
