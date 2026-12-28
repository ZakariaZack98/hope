/**
 * ফাইল: app/dashboard/profile/page.tsx
 * বিবরণ: স্টুডেন্ট রিড-অনলি প্রোফাইল সার্ভার কম্পোনেন্ট পেজ।
 */
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import Pill from "@/components/ui/Pill";
import StudentNav from "@/components/student/StudentNav";
import StudentProfileClient from "@/components/student/StudentProfileClient";

export default async function StudentProfilePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard/profile");
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "STUDENT") {
    redirect(user.role === "ADMIN" ? "/admin" : "/");
  }

  return (
    <main className="min-h-screen bg-[#FFF9FB] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="space-y-2">
          <Pill variant="badge" size="sm">
            Student Portal · Account
          </Pill>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2B1B24]">
            My Profile
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Your read-only account details, batch assignment, and password settings.
          </p>
        </header>

        <StudentNav />

        <StudentProfileClient />
      </div>
    </main>
  );
}
