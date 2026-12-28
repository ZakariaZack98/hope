/**
 * ফাইল: app/api/admin/progress/route.ts
 * বিবরণ: অ্যাডমিন ব্যাচভিত্তিক ডাইনামিক প্রগ্রেস ওভারভিউ (GET) API রুট।
 */
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireAdmin } from "@/lib/admin/enrollments";
import { getBatchProgressOverview } from "@/lib/attendance/service";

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
      `admin:${auth.user.id}:progress:batch`,
      60,
      60 * 1000
    );
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) =>
        limited.headers.set(k, v)
      );
      return limited;
    }

    const batchId = request.nextUrl.searchParams.get("batchId") || "";
    if (!idSchema.safeParse(batchId).success) {
      return NextResponse.json(
        { error: "INVALID_ID", message: "A valid batchId is required." },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const result = await getBatchProgressOverview(batchId);
    if (!result.ok) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Batch not found." },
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
