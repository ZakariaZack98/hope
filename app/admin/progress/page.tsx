/**
 * ফাইল: app/admin/progress/page.tsx
 * বিবরণ: অ্যাডমিন ব্যাচ প্রগ্রেস ও উপস্থিতি যোগ্যতা ড্যাশবোর্ড সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import AdminNav from "@/components/admin/AdminNav";
import AdminProgressClient from "@/components/admin/AdminProgressClient";

export default async function AdminProgressPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/progress");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Pill variant="badge" size="sm">
              Admin · Progress &amp; Eligibility
            </Pill>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
              Student Progress Overview
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Live attendance progress calculated from non-cancelled sessions (Online ≥ 10/12, Practical 4/4, Medical Camp ≥ 1). Final quiz (≥ 60%) is tracked separately in a later phase.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Signed in as <span className="font-semibold text-[#2B1B24]">{user.email}</span>
          </p>
        </header>

        <AdminNav />

        <AdminProgressClient />
      </div>
    </main>
  );
}
