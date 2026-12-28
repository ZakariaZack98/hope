/**
 * ফাইল: app/api/certificates/verify/[code]/route.ts
 * বিবরণ: পাবলিক সার্টিফিকেট ভেরিফিকেশন (GET) API রুট।
 * নিরাপত্তা: এনুমারেশন রোধে রেট লিমিট, ফরম্যাট যাচাই ও সর্বনিম্ন নন-PII DTO।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  isValidCertificateCode,
  verifyCertificateByCode,
} from "@/lib/certificates/service";

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const limited = rateLimit(request, "public:certificates:verify", 30, 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
      limited.headers.set(k, v)
    );
    return limited;
  }

  try {
    const { code } = await context.params;
    const normalized = code.trim().toUpperCase();

    if (!isValidCertificateCode(normalized)) {
      return NextResponse.json(
        { error: "INVALID_CODE", message: "Enter a valid certificate code (e.g. HOPE-2026-XXXXXXXXXXXX)." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await verifyCertificateByCode(normalized);
    if (!result) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "No certificate matched that verification code." },
        { status: 404, headers: AUTH_SECURITY_HEADERS }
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
