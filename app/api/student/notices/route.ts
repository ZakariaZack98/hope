/**
 * ফাইল: app/api/student/notices/route.ts
 * বিবরণ: স্টুডেন্টের জন্য প্রকাশিত ও নন-আর্কাইভড নোটিশ (GET) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireStudent } from "@/lib/student/auth";
import {
  getStudentNotices,
  studentNoticesQuerySchema,
} from "@/lib/student/service";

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
      `student:${auth.user.id}:notices`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const sp = request.nextUrl.searchParams;
    const parsed = studentNoticesQuerySchema.safeParse({
      page: sp.get("page") || undefined,
      limit: sp.get("limit") || undefined,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const data = await getStudentNotices(auth.user, parsed.data);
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
