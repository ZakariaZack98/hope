/**
 * ফাইল: app/dashboard/page.tsx
 * বিবরণ: স্টুডেন্ট ড্যাশবোর্ড ওভারভিউ সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStudentDashboardOverview } from "@/lib/student/service";
import Pill from "@/components/ui/Pill";
import StudentNav from "@/components/student/StudentNav";
import StudentDashboardClient from "@/components/student/StudentDashboardClient";

export default async function StudentDashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "STUDENT") {
    redirect(user.role === "ADMIN" ? "/admin" : "/");
  }

  // সার্ভার কম্পোনেন্টেই প্রাথমিক ড্যাশবোর্ড ডেটা ফেচ করে ডাবল-হপ ওয়াটারফল বাদ দেওয়া হলো
  const initialData = await getStudentDashboardOverview(user);

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="space-y-2">
          <Pill variant="badge" size="sm">
            HOPE by AFF · Student Portal
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            Student Dashboard
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            16-week Health Ambassador Programme (12 online classes, 4 practical trainings, and compulsory AFF free medical camp volunteering).
          </p>
        </header>

        <StudentNav />

        <StudentDashboardClient initialData={initialData} />
      </div>
    </main>
  );
}
