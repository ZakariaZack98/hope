import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  deactivateLinkedStudentUser,
  hasValidOrigin,
  requireAdmin,
} from "@/lib/admin/enrollments";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const limited = rateLimit(request, "admin:enrollments:deactivate", 20, 60 * 1000);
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

    const { id } = await context.params;
    const result = await deactivateLinkedStudentUser(id, auth.user);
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
