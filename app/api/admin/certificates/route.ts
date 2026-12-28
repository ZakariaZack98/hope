/**
 * ফাইল: app/api/admin/certificates/route.ts
 * বিবরণ: অ্যাডমিন সার্টিফিকেট তালিকা (GET) এবং ট্রানজাকশনাল ইস্যু (POST) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import {
  issueCertificate,
  issueCertificateSchema,
  listAdminCertificates,
  listCertificatesQuerySchema,
} from "@/lib/certificates/service";

export async function GET(request: NextRequest) {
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
      `admin:${auth.user.id}:certificates:list`,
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
    const parsed = listCertificatesQuerySchema.safeParse({
      batchId: sp.get("batchId") || undefined,
      status: sp.get("status") || undefined,
      page: sp.get("page") || undefined,
      limit: sp.get("limit") || undefined,
    });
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

    const data = await listAdminCertificates(parsed.data);
    return NextResponse.json(data, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}

export async function POST(request: NextRequest) {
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
      `admin:${auth.user.id}:certificates:issue`,
      20,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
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

    const parsed = issueCertificateSchema.safeParse(body);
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

    const result = await issueCertificate(auth.user.id, parsed.data);
    if (!result.ok) {
      const statusMap = {
        STUDENT_NOT_FOUND: 404,
        BATCH_NOT_FOUND: 404,
        BATCH_ARCHIVED: 409,
        NOT_ELIGIBLE: 409,
        CERTIFICATE_ALREADY_ISSUED: 409,
        CODE_COLLISION: 409,
      } as const;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status: statusMap[result.code], headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.certificate, {
      status: 201,
      headers: AUTH_SECURITY_HEADERS,
    });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
