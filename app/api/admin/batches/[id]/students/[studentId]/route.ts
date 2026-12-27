/**
 * ফাইল: app/api/admin/batches/[id]/students/[studentId]/route.ts
 * বিবরণ: ব্যাচ থেকে শিক্ষার্থীকে অ্যাটমিকভাবে সরিয়ে দেওয়ার (DELETE) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import { unassignStudentFromBatch } from "@/lib/batches/service";

interface RouteContext {
  params: Promise<{ id: string; studentId: string }>;
}

export async function DELETE(request: NextRequest, context: RouteContext) {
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

    const limited = rateLimit(request, `admin:${auth.user.id}:batches:unassign`, 30, 60 * 1000);
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
      return limited;
    }

    const { id, studentId } = await context.params;
    const result = await unassignStudentFromBatch(id, studentId);
    if (!result.ok) {
      const status = result.code === "INVALID_ID" ? 400 : 404;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status, headers: AUTH_SECURITY_HEADERS }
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
