import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import {
  adminListQuerySchema,
  listAdminEnrollments,
  requireAdmin,
} from "@/lib/admin/enrollments";

export async function GET(request: NextRequest) {
  const limited = rateLimit(request, "admin:enrollments:list", 60, 60 * 1000);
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

    const sp = request.nextUrl.searchParams;
    const parsed = adminListQuerySchema.safeParse({
      status: sp.get("status") || undefined,
      search: sp.get("search") || undefined,
      page: sp.get("page") || undefined,
      limit: sp.get("limit") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const data = await listAdminEnrollments(parsed.data);
    return NextResponse.json(data, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
