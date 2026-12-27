/**
 * ফাইল: app/api/admin/batches/[id]/students/route.ts
 * বিবরণ: ব্যাচে অ্যাটমিকভাবে শিক্ষার্থী অ্যাসাইন করার (POST) API রুট (সর্বোচ্চ ১৫ জন ক্যাপ এনফোর্সড)।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import { assignStudentSchema, assignStudentToBatch } from "@/lib/batches/service";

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

    const limited = rateLimit(request, `admin:${auth.user.id}:batches:assign`, 30, 60 * 1000);
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
      return limited;
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_JSON" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const parsed = assignStudentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await assignStudentToBatch(id, parsed.data.studentUserId);
    if (!result.ok) {
      const statusMap = {
        INVALID_ID: 400,
        BATCH_NOT_FOUND: 404,
        STUDENT_NOT_FOUND: 404,
        BATCH_CLOSED: 409,
        BATCH_FULL: 409,
        CONFLICT: 409,
      } as const;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status: statusMap[result.code], headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
