/**
 * ফাইল: app/api/admin/certificates/[id]/revoke/route.ts
 * বিবরণ: অ্যাডমিন সার্টিফিকেট সফট-রিভোক (POST) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import {
  OBJECT_ID_RE,
  revokeCertificate,
  revokeCertificateSchema,
} from "@/lib/certificates/service";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const auth = await requireAdmin();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN" },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    if (!hasValidOrigin(request)) {
      return NextResponse.json(
        { error: "INVALID_ORIGIN" },
        { status: 403, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const limited = rateLimit(
      request,
      `admin:${auth.user.id}:certificates:revoke`,
      20,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const { id } = await context.params;
    if (!OBJECT_ID_RE.test(id)) {
      return NextResponse.json(
        { error: "INVALID_ID", message: "Invalid certificate ID." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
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

    const parsed = revokeCertificateSchema.safeParse(body);
    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      return NextResponse.json(
        {
          error: "VALIDATION_ERROR",
          fieldErrors: flattened.fieldErrors,
          formErrors: flattened.formErrors,
        },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await revokeCertificate(id, auth.user.id, parsed.data);
    if (!result.ok) {
      const status = result.code === "NOT_FOUND" ? 404 : 409;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.certificate, {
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
