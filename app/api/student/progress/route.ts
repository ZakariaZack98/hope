/**
 * ফাইল: app/api/student/progress/route.ts
 * বিবরণ: কেবল লগইনকৃত স্টুডেন্টের নিজস্ব উপস্থিতি ও প্রগ্রেস (GET) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireStudent } from "@/lib/student/auth";
import { getStudentProgress } from "@/lib/student/service";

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
      `student:${auth.user.id}:progress`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const data = await getStudentProgress(auth.user);
    return NextResponse.json(data, {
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
