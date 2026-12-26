import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";

export default async function AdminIndexPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/enrollments");
  if (user.role !== "ADMIN") redirect("/dashboard");
  redirect("/admin/enrollments");
}
