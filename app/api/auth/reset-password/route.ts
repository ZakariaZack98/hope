/**
 * ফাইল: app/api/auth/reset-password/route.ts
 * বিবরণ: ৬-ডিজিট OTP যাচাই করে নতুন পাসওয়ার্ড সেট করার API (সর্বোচ্চ ৫ বার ভুল চেষ্টা সীমাসহ)।
 */
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel } from "@/lib/auth/userModel";
import { hashPassword } from "@/lib/auth/password";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import {
  hashResetOtp,
  MAX_OTP_ATTEMPTS,
  verifyResetOtpHash,
} from "@/lib/auth/otp";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin } from "@/lib/admin/enrollments";

const resetPasswordSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Enter a valid email address"),
    otp: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit verification code"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .max(128, "New password cannot exceed 128 characters"),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { error: "INVALID_ORIGIN" },
      { status: 403, headers: AUTH_SECURITY_HEADERS }
    );
  }

  const limited = rateLimit(request, "auth:reset-password", 10, 15 * 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
      limited.headers.set(k, v)
    );
    return limited;
  }

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_JSON" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const parsed = resetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { email, otp, newPassword } = parsed.data;
    await connectMongo();

    const user = (await UserModel.findOne({ email, isActive: true })
      .select("+resetOtpHash +resetOtpExpiresAt +resetOtpAttempts email isActive")
      .lean()) as {
      _id: unknown;
      email: string;
      isActive: boolean;
      resetOtpHash?: string | null;
      resetOtpExpiresAt?: Date | null;
      resetOtpAttempts?: number;
    } | null;

    if (
      !user ||
      !user.isActive ||
      !user.resetOtpHash ||
      !user.resetOtpExpiresAt
    ) {
      return NextResponse.json(
        { error: "INVALID_OR_EXPIRED_OTP", message: "Invalid or expired verification code." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    if (Date.now() > new Date(user.resetOtpExpiresAt).getTime()) {
      await UserModel.updateOne(
        { _id: user._id },
        {
          $set: {
            resetOtpHash: null,
            resetOtpExpiresAt: null,
            resetOtpAttempts: 0,
          },
        }
      );
      return NextResponse.json(
        { error: "INVALID_OR_EXPIRED_OTP", message: "This verification code has expired. Please request a new one." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const candidateHash = hashResetOtp(email, otp);
    const isMatch = verifyResetOtpHash(user.resetOtpHash, candidateHash);

    if (!isMatch) {
      const nextAttempts = (user.resetOtpAttempts ?? 0) + 1;
      if (nextAttempts >= MAX_OTP_ATTEMPTS) {
        await UserModel.updateOne(
          { _id: user._id },
          {
            $set: {
              resetOtpHash: null,
              resetOtpExpiresAt: null,
              resetOtpAttempts: 0,
            },
          }
        );
        return NextResponse.json(
          {
            error: "OTP_LOCKED",
            message: "Too many incorrect attempts. Please request a new verification code.",
          },
          { status: 429, headers: AUTH_SECURITY_HEADERS }
        );
      }

      await UserModel.updateOne(
        { _id: user._id },
        { $set: { resetOtpAttempts: nextAttempts } }
      );

      return NextResponse.json(
        { error: "INVALID_OR_EXPIRED_OTP", message: "Invalid or expired verification code." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const newHash = await hashPassword(newPassword);
    await UserModel.updateOne(
      { _id: user._id },
      {
        $set: {
          passwordHash: newHash,
          mustChangePassword: false,
          passwordChangedAt: new Date(),
          resetOtpHash: null,
          resetOtpExpiresAt: null,
          resetOtpAttempts: 0,
        },
      }
    );

    return NextResponse.json(
      { ok: true, message: "Password updated successfully. You can now sign in." },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
