/**
 * ফাইল: app/api/admin/notices/[id]/route.ts
 * বিবরণ: নোটিশ আপডেট, পাবলিশ/আনপাবলিশ বা soft-archive (PATCH) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import { updateNotice, updateNoticeSchema } from "@/lib/notices/service";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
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

    const limited = rateLimit(request, `admin:${auth.user.id}:notices:update`, 30, 60 * 1000);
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

    const parsed = updateNoticeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await updateNotice(id, parsed.data);
    if (!result.ok) {
      const statusMap = {
        INVALID_ID: 400,
        BATCH_REQUIRED: 400,
        NOT_FOUND: 404,
        BATCH_NOT_FOUND: 404,
        NOTICE_ARCHIVED: 409,
      } as const;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status: statusMap[result.code], headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.notice, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
