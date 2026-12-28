/**
 * ফাইল: app/dashboard/schedules/page.tsx
 * বিবরণ: স্টুডেন্ট ক্লাস শিডিউল সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import StudentNav from "@/components/student/StudentNav";
import StudentSchedulesClient from "@/components/student/StudentSchedulesClient";

export default async function StudentSchedulesPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard/schedules");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "STUDENT") {
    redirect(user.role === "ADMIN" ? "/admin" : "/");
  }

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="space-y-2">
          <Pill variant="badge" size="sm">
            Student Portal · Schedule
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            Class Schedules
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            View upcoming and past sessions for your assigned batch with secure join links and venues.
          </p>
        </header>

        <StudentNav />

        <StudentSchedulesClient />
      </div>
    </main>
  );
}
