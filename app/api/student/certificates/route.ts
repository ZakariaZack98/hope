/**
 * ফাইল: app/api/student/certificates/route.ts
 * বিবরণ: কেবল লগইনকৃত স্টুডেন্টের নিজস্ব সার্টিফিকেট তালিকা (GET) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireStudent } from "@/lib/student/auth";
import { getStudentCertificates } from "@/lib/certificates/service";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireStudent();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.error },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const limited = rateLimit(
      request,
      `student:${auth.user.id}:certificates`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const items = await getStudentCertificates(auth.user);
    return NextResponse.json(
      { items },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
