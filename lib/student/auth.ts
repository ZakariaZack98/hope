/**
 * ফাইল: lib/student/auth.ts
 * বিবরণ: স্টুডেন্ট API রুটের জন্য DB-ভিত্তিক সেশন, রোল এবং প্রথম লগইনে পাসওয়ার্ড পরিবর্তন যাচাই।
 */
import { getSessionUser } from "@/lib/auth/session";
import type { PublicUserDto } from "@/lib/auth/schemas";

export type StudentAuthResult =
  | { ok: true; user: PublicUserDto }
  | {
      ok: false;
      status: 401 | 403;
      error: "UNAUTHORIZED" | "PASSWORD_CHANGE_REQUIRED" | "FORBIDDEN";
    };

/**
 * সেশন কুকি ও MongoDB ইউজার যাচাই করে নিশ্চিত করে যে কলকারী একজন সক্রিয় STUDENT
 * এবং প্রথম লগইনের পাসওয়ার্ড পরিবর্তন সম্পন্ন করেছেন।
 */
export async function requireStudent(): Promise<StudentAuthResult> {
  const user = await getSessionUser();
  if (!user) {
    return { ok: false, status: 401, error: "UNAUTHORIZED" };
  }
  if (user.mustChangePassword) {
    return { ok: false, status: 403, error: "PASSWORD_CHANGE_REQUIRED" };
  }
  if (user.role !== "STUDENT") {
    return { ok: false, status: 403, error: "FORBIDDEN" };
  }
  return { ok: true, user };
}
