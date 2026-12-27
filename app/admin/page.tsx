import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";

export default async function AdminIndexPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/enrollments");
  // ডিফেন্স-ইন-ডেপথ: proxy.ts ছাড়াও সার্ভার কম্পোনেন্টে পাসওয়ার্ড পরিবর্তন বাধ্যতামূলক করা
  if (user.mustChangePassword) redirect("/change-password");
  if (user.role !== "ADMIN") redirect("/dashboard");
  redirect("/admin/enrollments");
}
