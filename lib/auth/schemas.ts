/**
 * ফাইল: lib/auth/schemas.ts
 * বিবরণ: Zod ভ্যালিডেশন স্কিমা এবং ইউজার ডিটিও (DTO) ইন্টারফেস।
 */
import { z } from "zod";
import { UserRole } from "./userModel";

// লগইন রিকোয়েস্ট ভ্যালিডেশন স্কিমা
export const loginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1).max(128),
  })
  .strict();

// পাসওয়ার্ড পরিবর্তনের রিকোয়েস্ট ভ্যালিডেশন স্কিমা
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: z.string().min(8).max(128),
  })
  .strict()
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

// ক্লায়েন্টে পাঠানো পাবলিক ইউজার ডেটা অবজেক্ট (DTO) ইন্টারফেস
export interface PublicUserDto {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  mustChangePassword: boolean;
  batchId: string | null;
  enrollmentId: string | null;
  lastLoginAt: Date | null;
}
