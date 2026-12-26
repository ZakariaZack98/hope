/**
 * ফাইল: lib/auth/password.ts
 * বিবরণ: Node.js এর বিল্ট-ইন crypto মডিউল ব্যবহার করে পাসওয়ার্ড হ্যাশিং ও ভেরিফিকেশন।
 */
import crypto from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(crypto.scrypt);

/**
 * প্লেইন টেক্সট পাসওয়ার্ডকে scrypt অ্যালগরিদম দিয়ে হ্যাশ করে।
 * ফরম্যাট: scrypt${salt}${hashHex}
 */
export async function hashPassword(plain: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(plain, salt, 64)) as Buffer;
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

/**
 * stored পাসওয়ার্ড হ্যাশের সাথে প্লেইন পাসওয়ার্ড নিরাপদে (timingSafeEqual) যাচাই করে।
 */
export async function verifyPassword(plain: string, stored: string): Promise<boolean> {
  try {
    const parts = stored.split("$");
    if (parts.length !== 3 || parts[0] !== "scrypt") {
      return false;
    }
    const [, salt, hashHex] = parts;
    const derivedKey = (await scryptAsync(plain, salt, 64)) as Buffer;
    const hashBuffer = Buffer.from(hashHex, "hex");
    if (derivedKey.length !== hashBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(derivedKey, hashBuffer);
  } catch {
    return false;
  }
}
