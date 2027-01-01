/**
 * ফাইল: app/api/admin/enrollments/[id]/resend-consent/route.ts
 * বিবরণ: অ্যাডমিন থেকে গার্ডিয়ানের ইমেইলে নতুন কনসেন্ট লিংক পুনরায় পাঠানোর (POST) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  hasValidOrigin,
  requireAdmin,
  resendGuardianConsentEmail,
} from "@/lib/admin/enrollments";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { error: "INVALID_ORIGIN" },
      { status: 403, headers: AUTH_SECURITY_HEADERS }
    );
  }

  try {
    const auth = await requireAdmin();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN" },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const limited = rateLimit(
      request,
      `admin:${auth.user.id}:enrollments:resend-consent`,
      10,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const baseUrl =
      process.env.NODE_ENV === "production"
        ? process.env.APP_BASE_URL
        : process.env.APP_BASE_URL || request.nextUrl.origin;

    let normalizedBaseUrl: string | null = null;
    if (baseUrl) {
      try {
        normalizedBaseUrl = new URL(baseUrl).origin;
      } catch {
        normalizedBaseUrl = null;
      }
    }

    if (!normalizedBaseUrl) {
      return NextResponse.json(
        { error: "MISCONFIGURED_APP_BASE_URL" },
        { status: 500, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await resendGuardianConsentEmail(id, auth.user, normalizedBaseUrl);

    if (!result.ok) {
      const status =
        result.code === "INVALID_ID"
          ? 400
          : result.code === "NOT_FOUND"
            ? 404
            : 409;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result, {
      status: 200,
      headers: AUTH_SECURITY_HEADERS,
    });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
