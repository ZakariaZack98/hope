/**
 * ফাইল: proxy.ts (Next.js 16 রুট লেভেল প্রক্সি)
 * বিবরণ: প্রটেক্টেড রুটে অ্যাক্সেস কন্ট্রোল ও রিডাইরেকশন হ্যান্ডেল করে (কোনো ডিবি কল ছাড়া)।
 */
import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/change-password"],
};

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  // লগইন পেজে রিডাইরেক্ট করার হেল্পার ফাংশন
  const redirectToLogin = () => {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    const res = NextResponse.redirect(loginUrl);
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("Referrer-Policy", "no-referrer");
    return res;
  };

  if (!token) {
    return redirectToLogin();
  }

  // সেশন টোকেন ভেরিফাই করা
  const payload = await verifySessionToken(token);
  if (!payload) {
    return redirectToLogin();
  }

  // যদি পাসওয়ার্ড পরিবর্তন করা বাধ্যতামূলক থাকে (mcp === true)
  if (payload.mcp === true && pathname !== "/change-password") {
    const changePwdUrl = new URL("/change-password", request.url);
    const res = NextResponse.redirect(changePwdUrl);
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("Referrer-Policy", "no-referrer");
    return res;
  }

  // যদি এডমিন রুট হয় কিন্তু ইউজার এডমিন না হয়
  if (pathname.startsWith("/admin") && payload.role !== "ADMIN") {
    const dashboardUrl = new URL("/dashboard", request.url);
    const res = NextResponse.redirect(dashboardUrl);
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("Referrer-Policy", "no-referrer");
    return res;
  }

  return NextResponse.next();
}
