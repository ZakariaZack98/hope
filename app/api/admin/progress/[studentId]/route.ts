/**
 * ফাইল: app/api/admin/progress/[studentId]/route.ts
 * বিবরণ: একজন শিক্ষার্থীর সেশনভিত্তিক উপস্থিতি ইতিহাস ও প্রগ্রেস সামারি (GET) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireAdmin } from "@/lib/admin/enrollments";
import { getStudentProgressDetail } from "@/lib/attendance/service";

const idSchema = z.string().regex(/^[a-f0-9]{24}$/i);

interface RouteContext {
  params: Promise<{ studentId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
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
      `admin:${auth.user.id}:progress:student`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const { studentId } = await context.params;
    if (!idSchema.safeParse(studentId).success) {
      return NextResponse.json(
        { error: "INVALID_ID", message: "A valid studentId is required." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await getStudentProgressDetail(studentId);
    if (!result.ok) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Student not found." },
        { status: 404, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.data, {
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
