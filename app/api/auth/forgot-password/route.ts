/**
 * ফাইল: app/api/auth/forgot-password/route.ts
 * বিবরণ: পাসওয়ার্ড রিসেট ৬-ডিজিট OTP অনুরোধ API (অ্যান্টি-এনুমারেশন সুরক্ষাসহ)।
 */
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel } from "@/lib/auth/userModel";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import {
  generateSixDigitOtp,
  hashResetOtp,
  OTP_TTL_MINUTES,
} from "@/lib/auth/otp";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin } from "@/lib/admin/enrollments";
import { sendPasswordResetOtpEmail } from "@/lib/notifications/email";

const forgotPasswordSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  })
  .strict();

const GENERIC_MESSAGE =
  "If an active account matches that email, a 6-digit verification code has been sent.";

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { error: "INVALID_ORIGIN" },
      { status: 403, headers: AUTH_SECURITY_HEADERS }
    );
  }

  const limited = rateLimit(request, "auth:forgot-password", 5, 15 * 60 * 1000);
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

    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { email } = parsed.data;
    await connectMongo();

    const user = (await UserModel.findOne({ email, isActive: true })
      .select("email fullName isActive")
      .lean()) as {
      _id: unknown;
      email: string;
      fullName: string;
      isActive: boolean;
    } | null;

    if (user && user.isActive) {
      const otp = generateSixDigitOtp();
      const resetOtpHash = hashResetOtp(email, otp);
      const resetOtpExpiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000);

      await UserModel.updateOne(
        { _id: user._id },
        {
          $set: {
            resetOtpHash,
            resetOtpExpiresAt,
            resetOtpAttempts: 0,
          },
        }
      );

      // ইমেইল ব্যর্থ হলেও রেসপন্স সবসময় অভিন্ন থাকবে (anti-enumeration)
      await sendPasswordResetOtpEmail({
        to: user.email,
        fullName: user.fullName,
        otp,
        expiresMinutes: OTP_TTL_MINUTES,
      }).catch(() => null);
    }

    return NextResponse.json(
      { ok: true, message: GENERIC_MESSAGE },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
