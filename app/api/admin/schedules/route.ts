/**
 * ফাইল: app/api/admin/schedules/route.ts
 * বিবরণ: অ্যাডমিন ক্লাস শিডিউল লিস্ট (GET) এবং নতুন সেশন তৈরি (POST) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { hasValidOrigin, requireAdmin } from "@/lib/admin/enrollments";
import {
  createSchedule,
  createScheduleSchema,
  listSchedules,
  listSchedulesQuerySchema,
} from "@/lib/schedules/service";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN" },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const limited = rateLimit(request, `admin:${auth.user.id}:schedules:list`, 60, 60 * 1000);
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
      return limited;
    }

    const sp = request.nextUrl.searchParams;
    const parsed = listSchedulesQuerySchema.safeParse({
      batchId: sp.get("batchId") || undefined,
      type: sp.get("type") || undefined,
      status: sp.get("status") || undefined,
      limit: sp.get("limit") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const items = await listSchedules(parsed.data);
    return NextResponse.json({ items }, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}

export async function POST(request: NextRequest) {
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

    const limited = rateLimit(request, `admin:${auth.user.id}:schedules:create`, 30, 60 * 1000);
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

    const parsed = createScheduleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await createSchedule(parsed.data);
    if (!result.ok) {
      const status = result.code === "BATCH_NOT_FOUND" ? 404 : 409;
      return NextResponse.json(
        { error: result.code, message: result.message },
        { status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(result.schedule, { status: 201, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
