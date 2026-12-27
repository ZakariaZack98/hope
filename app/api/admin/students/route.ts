/**
 * ফাইল: app/api/admin/students/route.ts
 * বিবরণ: ব্যাচ অ্যাসাইনমেন্ট পিকারের জন্য মিনিমাল স্টুডেন্ট লিস্ট (GET) API রুট।
 * সিকিউরিটি: কোনো passwordHash, গার্ডিয়ান PII বা সেফগার্ডিং নোট রিটার্ন করা হয় না।
 */
import { NextRequest, NextResponse } from "next/server";
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/enrollments/ratelimit";
import { requireAdmin } from "@/lib/admin/enrollments";
import { listStudentsPicker, listStudentsQuerySchema } from "@/lib/batches/service";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (!auth.ok) {
      return NextResponse.json(
        { error: auth.status === 401 ? "UNAUTHORIZED" : "FORBIDDEN" },
        { status: auth.status, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const limited = rateLimit(request, `admin:${auth.user.id}:students:list`, 60, 60 * 1000);
    if (limited) {
      Object.entries(AUTH_SECURITY_HEADERS).forEach(([k, v]) => limited.headers.set(k, v));
      return limited;
    }

    const sp = request.nextUrl.searchParams;
    const parsed = listStudentsQuerySchema.safeParse({
      search: sp.get("search") || undefined,
      unassignedOnly: sp.get("unassignedOnly") || undefined,
      includeInactive: sp.get("includeInactive") || undefined,
      limit: sp.get("limit") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400, headers: AUTH_SECURITY_HEADERS }
      );
    }

    const items = await listStudentsPicker(parsed.data);
    return NextResponse.json({ items }, { status: 200, headers: AUTH_SECURITY_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
