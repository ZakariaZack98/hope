/**
 * ফাইল: app/api/auth/change-password/route.ts
 * বিবরণ: প্রথম লগইনে পাসওয়ার্ড পরিবর্তনের API রুট হ্যান্ডলার (POST)।
 */
import { NextRequest, NextResponse } from "next/server";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel } from "@/lib/auth/userModel";
import { changePasswordSchema } from "@/lib/auth/schemas";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  getSessionUser,
  signSessionToken,
  SESSION_COOKIE,
  getSessionCookieOptions,
  AUTH_SECURITY_HEADERS,
} from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin } from "@/lib/admin/enrollments";

export async function POST(request: NextRequest) {
  // রেট লিমিট চেক
  const limited = rateLimit(request, "auth:change-password", 5, 15 * 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([key, val]) => {
      limited.headers.set(key, val);
    });
    return limited;
  }

  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json(
        { error: "UNAUTHORIZED" },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    if (!hasValidOrigin(request)) {
      return NextResponse.json(
        { error: "INVALID_ORIGIN" },
        { status: 403, headers: AUTH_SECURITY_HEADERS }
      );
    }

    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // Zod দিয়ে ইনপুট ভ্যালিডেশন
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", details: parsed.error.format() },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { currentPassword, newPassword } = parsed.data;

    await connectMongo();

    const user = await UserModel.findById(sessionUser.id)
      .select(
        "+passwordHash email fullName role isActive batchId enrollmentId lastLoginAt"
      )
      .lean();

    if (!user || !user.isActive || !user.passwordHash) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS" },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // বর্তমান পাসওয়ার্ড যাচাই
    const isValid = await verifyPassword(currentPassword, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS" },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // নতুন পাসওয়ার্ড হ্যাশ করা
    const newHash = await hashPassword(newPassword);
    const now = new Date();

    // ডাটাবেসে পাসওয়ার্ড আপডেট এবং mustChangePassword ফলস করা
    await UserModel.updateOne(
      { _id: user._id },
      {
        $set: {
          passwordHash: newHash,
          mustChangePassword: false,
          passwordChangedAt: now,
        },
      }
    );

    // নতুন ফ্রেশ সেশন টোকেন ইস্যু করা (mcp: false সহ)
    const token = await signSessionToken({
      sub: String(user._id),
      role: user.role,
      mcp: false,
    });

    const cookieOptions = getSessionCookieOptions();
    const updatedUser = {
      ...sessionUser,
      mustChangePassword: false,
    };

    const response = NextResponse.json(
      { ok: true, user: updatedUser },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );

    response.cookies.set({
      name: SESSION_COOKIE,
      value: token,
      ...cookieOptions,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
