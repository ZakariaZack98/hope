/**
 * ফাইল: app/api/admin/batches/[id]/route.ts
 * বিবরণ: নির্দিষ্ট ব্যাচের ডিটেইল + রোস্টার (GET) এবং আপডেট/সফট-আর্কাইভ (PATCH) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import {
  getBatchDetail,
  toObjectId,
  updateBatch,
  updateBatchSchema,
} from "@/lib/batches/service";

interface RouteContext {
  params: Promise<{ id: string }>;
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

    const limited = rateLimit(request, `admin:${auth.user.id}:batches:detail`, 60, 60 * 1000);
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
      return limited;
    }

    const { id } = await context.params;
    if (!toObjectId(id)) {
      return NextResponse.json(
        { error: "INVALID_ID", message: "Invalid batch ID." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }
    const detail = await getBatchDetail(id);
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

    const limited = rateLimit(request, `admin:${auth.user.id}:batches:update`, 20, 60 * 1000);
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

    const parsed = updateBatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const { id } = await context.params;
    const result = await updateBatch(id, parsed.data);
    if (!result.ok) {
      const statusMap = {
        INVALID_ID: 400,
        NOT_FOUND: 404,
        INVALID_DATES: 400,
        CAPACITY_BELOW_ENROLLED: 409,
      } as const;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status: statusMap[result.code], headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.batch, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
