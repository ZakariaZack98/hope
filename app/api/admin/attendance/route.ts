/**
 * ফাইল: app/api/admin/attendance/route.ts
 * বিবরণ: অ্যাডমিন সেশন রোস্টার ও উপস্থিতি মার্ক রিড (GET) এবং বাল্ক আপসার্ট (POST) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import {
  bulkMarkAttendance,
  bulkMarkAttendanceSchema,
  getSessionAttendanceRoster,
} from "@/lib/attendance/service";

const idSchema = z.string().regex(/^[a-f0-9]{24}$/i);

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
      `admin:${auth.user.id}:attendance:get`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const scheduleId = request.nextUrl.searchParams.get("scheduleId") || "";
    if (!idSchema.safeParse(scheduleId).success) {
      return NextResponse.json(
        { error: "INVALID_ID", message: "A valid scheduleId is required." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await getSessionAttendanceRoster(scheduleId);
    if (!result.ok) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Class schedule not found." },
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
      `admin:${auth.user.id}:attendance:mark`,
      30,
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

    const parsed = bulkMarkAttendanceSchema.safeParse(body);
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

    const result = await bulkMarkAttendance(auth.user.id, parsed.data);
    if (!result.ok) {
      const status =
        result.code === "SCHEDULE_NOT_FOUND"
          ? 404
          : result.code === "SCHEDULE_CANCELLED" || result.code === "BATCH_ARCHIVED"
            ? 409
            : 400;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result, {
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
