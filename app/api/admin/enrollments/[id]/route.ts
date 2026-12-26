import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  adminUpdateEnrollmentSchema,
  getAdminEnrollmentDetail,
  hasValidOrigin,
  requireAdmin,
  updateAdminEnrollmentStatus,
} from "@/lib/admin/enrollments";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const limited = rateLimit(request, "admin:enrollments:detail", 60, 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
    return limited;
  }

  try {
    const auth = await requireAdmin();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN" },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const detail = await getAdminEnrollmentDetail(id);
    if (!detail) {
      return NextResponse.json(
        { error: "NOT_FOUND" },
        { status: 404, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(detail, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const limited = rateLimit(request, "admin:enrollments:update", 20, 60 * 1000);
  if (limited) {
    Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
    return limited;
  }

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

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "INVALID_JSON" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const parsed = adminUpdateEnrollmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await updateAdminEnrollmentStatus(id, auth.user, parsed.data);
    if (!result.ok) {
      const status =
        result.code === "INVALID_ID"
          ? 400
          : result.code === "NOT_FOUND"
            ? 404
            : 409;
      return NextResponse.json(
        { error: result.code },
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
