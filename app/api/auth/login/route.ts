/**
 * ফাইল: app/api/auth/login/route.ts
 * বিবরণ: ব্যবহারকারী লগইন API রুট হ্যান্ডলার (POST)।
 */
import { NextRequest, NextResponse } from "next/server";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel } from "@/lib/auth/userModel";
import { loginSchema } from "@/lib/auth/schemas";
import { verifyPassword } from "@/lib/auth/password";
import {
  signSessionToken,
  SESSION_COOKIE,
  getSessionCookieOptions,
  AUTH_SECURITY_HEADERS,
} from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";

export async function POST(request: NextRequest) {
  // রেট লিমিট চেক (১০টি রিকোয়েস্ট প্রতি ১৫ মিনিট)
  const limited = rateLimit(request, "auth:login", 10, 15 * 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([key, val]) => {
      limited.headers.set(key, val);
    });
    return limited;
  }

  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_REQUEST_BODY" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // Zod স্কিমা দিয়ে ইনপুট ভ্যালিডেশন
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", details: parsed.error.format() },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { email, password } = parsed.data;

    await connectMongo();

    // ইউজার কুয়েরি এবং পাসওয়ার্ড হ্যাশ সিলেক্ট করা
    const user = await UserModel.findOne({ email })
      .select(
        "+passwordHash email fullName role mustChangePassword isActive batchId enrollmentId lastLoginAt"
      )
      .lean();

    if (!user || !user.isActive || !user.passwordHash) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS" },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // পাসওয়ার্ড ভেরিফিকেশন
    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS" },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    // সর্বশেষ লগইন সময় আপডেট করা (অ্যাটমিক অপারেশন)
    const now = new Date();
    await UserModel.updateOne(
      { _id: user._id },
      { $set: { lastLoginAt: now } }
    );

    // সেশন টোকেন সাইন করা
    const token = await signSessionToken({
      sub: String(user._id),
      role: user.role,
      mcp: user.mustChangePassword,
    });

    const cookieOptions = getSessionCookieOptions();
    const response = NextResponse.json(
      {
        user: {
          id: String(user._id),
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          mustChangePassword: user.mustChangePassword,
          batchId: user.batchId ? String(user.batchId) : null,
          enrollmentId: user.enrollmentId ? String(user.enrollmentId) : null,
          lastLoginAt: now,
        },
      },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );

    // কুকি সেট করা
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
