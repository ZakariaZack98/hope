/**
 * ফাইল: app/admin/attendance/page.tsx
 * বিবরণ: অ্যাডমিন ম্যানুয়াল অ্যাটেনডেন্স মার্কিং সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import AdminNav from "@/components/admin/AdminNav";
import AdminAttendanceClient from "@/components/admin/AdminAttendanceClient";

export default async function AdminAttendancePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/attendance");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "ADMIN") redirect("/dashboard");

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Pill variant="badge" size="sm">
              Admin · Attendance Tracking
            </Pill>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
              Manual Attendance
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Select a batch and session to mark or update attendance for active students (up to 15 per batch).
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Signed in as <span className="font-semibold text-[#2B1B24]">{user.email}</span>
          </p>
        </header>

        <AdminNav />

        <AdminAttendanceClient />
      </div>
    </main>
  );
}
