/**
 * ফাইল: app/admin/notices/page.tsx
 * বিবরণ: অ্যাডমিন নোটিশ ম্যানেজমেন্ট সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import AdminNav from "@/components/admin/AdminNav";
import AdminNoticesClient from "@/components/admin/AdminNoticesClient";

export default async function AdminNoticesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/notices");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Pill variant="badge" size="sm">
              Admin · Student Announcements
            </Pill>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
              Notices
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Publish plain-text announcements for all students or a specific batch. Notices are soft-archived only to preserve safeguarding audit trails.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Signed in as <span className="font-semibold text-[#2B1B24]">{user.email}</span>
          </p>
        </header>

        <AdminNav />

        <AdminNoticesClient />
      </div>
    </main>
  );
}
