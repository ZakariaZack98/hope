/**
 * ফাইল: app/api/auth/session/route.ts
 * বিবরণ: বর্তমান সেশন ইউজার স্ট্যাটাস চেক করার API রুট হ্যান্ডলার (GET)।
 */
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, AUTH_SECURITY_HEADERS } from "@/lib/auth/session";

export async function GET(_request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { authenticated: false, user: null },
        { status: 401, headers: AUTH_SECURITY_HEADERS }
      );
    }

    return NextResponse.json(
      { authenticated: true, user },
      { status: 200, headers: AUTH_SECURITY_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { authenticated: false, user: null },
      { status: 401, headers: AUTH_SECURITY_HEADERS }
    );
  }
}
