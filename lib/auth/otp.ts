/**
 * ফাইল: lib/auth/otp.ts
 * বিবরণ: ক্রিপ্টোগ্রাফিকভাবে নিরাপদ ৬-ডিজিট OTP তৈরি, হ্যাশিং ও timingSafeEqual যাচাই।
 */
import crypto from "node:crypto";

export const OTP_TTL_MINUTES = 10;
export const MAX_OTP_ATTEMPTS = 5;

/** crypto.randomInt ব্যবহার করে ৬-ডিজিট OTP তৈরি করে (কখনো Math.random নয়) */
export function generateSixDigitOtp(): string {
  return String(crypto.randomInt(100000, 1000000));
}

/**
 * ইমেইল + OTP-কে HMAC-SHA256 দিয়ে হ্যাশ করে (যাতে দুটি ইউজারের একই OTP হলেও হ্যাশ ভিন্ন হয়)।
 */
export function hashResetOtp(emailNormalized: string, otp: string): string {
  const secret = process.env.SESSION_SECRET || "hope-otp-fallback-key";
  return crypto
    .createHmac("sha256", secret)
    .update(`${emailNormalized.trim().toLowerCase()}:${otp.trim()}`)
    .digest("hex");
}

/** কনস্ট্যান্ট-টাইমে দুটি hex হ্যাশ তুলনা করে */
export function verifyResetOtpHash(storedHash: string, candidateHash: string): boolean {
  try {
    const a = Buffer.from(storedHash, "hex");
    const b = Buffer.from(candidateHash, "hex");
    if (a.length === 0 || a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
