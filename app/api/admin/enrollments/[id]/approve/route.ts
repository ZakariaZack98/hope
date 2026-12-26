import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  adminApproveEnrollmentSchema,
  approveAndProvisionEnrollment,
  hasValidOrigin,
  requireAdmin,
} from "@/lib/admin/enrollments";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const limited = rateLimit(request, "admin:enrollments:approve", 20, 60 * 1000);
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

    let body: unknown = {};
    try {
      const text = await request.text();
      if (text.trim()) {
        body = JSON.parse(text);
      }
    } catch {
      return NextResponse.json(
        { error: "INVALID_JSON" },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const parsed = adminApproveEnrollmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const origin =
      process.env.NODE_ENV === "production"
        ? process.env.APP_BASE_URL
        : process.env.APP_BASE_URL || request.nextUrl.origin;

    if (!origin) {
      return NextResponse.json(
        { error: "MISCONFIGURED_APP_BASE_URL" },
        { status: 500, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await approveAndProvisionEnrollment(id, auth.user, parsed.data, origin);

    if (!result.ok) {
      const statusMap = {
        INVALID_ID: 400,
        NOT_FOUND: 404,
        ALREADY_APPROVED: 409,
        CONSENT_REQUIRED: 409,
        EMAIL_ALREADY_EXISTS: 409,
      } as const;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status: statusMap[result.code], headers: AUTH_SECURITY_HEADERS }
      );
    }

    // SECURITY: Plaintext temporary password is returned once here and never persisted or logged.
    return NextResponse.json(result, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
