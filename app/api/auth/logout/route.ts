/**
 * ফাইল: app/api/auth/logout/route.ts
 * বিবরণ: ব্যবহারকারী লগআউট API রুট হ্যান্ডলার (POST)। সেশন কুকি ক্লিয়ার করে।
 */
import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  getSessionCookieOptions,
  AUTH_SECURITY_HEADERS,
} from "@/lib/auth/session";

export async function POST(_request: NextRequest) {
  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: AUTH_SECURITY_HEADERS }
  );

  // সেশন কুকি মেয়াদোত্তীর্ণ করে মুছে ফেলা
  response.cookies.set({
    name: SESSION_COOKIE,
    value: "",
    ...getSessionCookieOptions(0),
  });

  return response;
}
