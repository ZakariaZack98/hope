/**
 * ফাইল: lib/auth/session.ts
 * বিবরণ: সেশন কুকি, সেশন টোকেন সাইনিং, ভেরিফিকেশন এবং কারেন্ট ইউজার রিড করার ফাংশন।
 */
import { cookies } from "next/headers";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel, UserRole } from "@/lib/auth/userModel";
import { PublicUserDto } from "@/lib/auth/schemas";

export const SESSION_COOKIE = "hope_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // ৭ দিন

export const AUTH_SECURITY_HEADERS = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
};

export interface SessionPayload {
  sub: string;
  role: UserRole;
  mcp: boolean; // mustChangePassword ফ্ল্যাগ
  iat: number;
  iatMs?: number; // একই সেকেন্ডে পাসওয়ার্ড পরিবর্তনের সাথে নিখুঁত তুলনার জন্য
  exp: number;
}

/** Base64URL এনকোডিং ফাংশন */
function base64UrlEncode(data: string | Uint8Array): string {
  const buffer = typeof data === "string" ? Buffer.from(data, "utf8") : Buffer.from(data);
  return buffer
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

/** Base64URL ডিকোডিং ফাংশন */
function base64UrlDecode(str: string): string {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) {
    str += "=";
  }
  return Buffer.from(str, "base64").toString("utf8");
}

// SESSION_SECRET অনুযায়ী CryptoKey প্রমিস মেমোইজ করা হয় যাতে প্রতি রিকোয়েস্টে importKey না লাগে
let cachedSigningKey: { secret: string; promise: Promise<CryptoKey> } | null = null;

/** Web Crypto API ব্যবহার করে HMAC-SHA256 সাইনিং কি তৈরি ও ক্যাশ করে */
async function getSigningKey(): Promise<CryptoKey> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is missing");
  }
  if (cachedSigningKey && cachedSigningKey.secret === secret) {
    return await cachedSigningKey.promise;
  }
  const encoder = new TextEncoder();
  const promise = crypto.subtle
    .importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign", "verify"]
    )
    .catch((err) => {
      cachedSigningKey = null;
      throw err;
    });
  cachedSigningKey = { secret, promise };
  return await promise;
}

/** সেশন টোকেন (JWT স্টাইল) সাইন করে */
export async function signSessionToken(
  payload: Omit<SessionPayload, "iat" | "iatMs" | "exp">
): Promise<string> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is missing");
  }

  const iatMs = Date.now();
  const iat = Math.floor(iatMs / 1000);
  const exp = iat + SESSION_MAX_AGE_SECONDS;
  const fullPayload: SessionPayload = { ...payload, iat, iatMs, exp };

  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;

  const key = await getSigningKey();
  const encoder = new TextEncoder();
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(signingInput)
  );
  const encodedSignature = base64UrlEncode(new Uint8Array(signature));

  return `${signingInput}.${encodedSignature}`;
}

/** সেশন টোকেন ভেরিফাই করে এবং পেলোড রিটার্ন করে */
export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      return null;
    }
    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const signingInput = `${encodedHeader}.${encodedPayload}`;

    const key = await getSigningKey();
    const encoder = new TextEncoder();
    const signatureBuffer = Buffer.from(
      encodedSignature.replace(/-/g, "+").replace(/_/g, "/"),
      "base64"
    );

    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBuffer,
      encoder.encode(signingInput)
    );

    if (!isValid) {
      return null;
    }

    const payloadJson = base64UrlDecode(encodedPayload);
    const payload = JSON.parse(payloadJson) as SessionPayload;

    const now = Math.floor(Date.now() / 1000);
    if (typeof payload.exp !== "number" || now >= payload.exp) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

/** সেশন কুকির অপশন রিটার্ন করে */
export function getSessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

/** বর্তমান লগইন করা ইউজারের সেশন কুকি চেক করে ইউজার ডেটা ফেচ করে */
export async function getSessionUser(): Promise<PublicUserDto | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) {
      return null;
    }

    const payload = await verifySessionToken(token);
    if (!payload || !payload.sub) {
      return null;
    }

    await connectMongo();

    const user = (await UserModel.findById(payload.sub)
      .select(
        "email fullName role mustChangePassword isActive batchId enrollmentId lastLoginAt passwordChangedAt"
      )
      .lean()) as {
      _id: any;
      email: string;
      fullName: string;
      role: UserRole;
      mustChangePassword: boolean;
      isActive: boolean;
      batchId?: any;
      enrollmentId?: any;
      lastLoginAt?: Date | null;
      passwordChangedAt?: Date | null;
    } | null;

    if (!user || !user.isActive) {
      return null;
    }

    // পাসওয়ার্ড পরিবর্তনের সময় টোকেন ইস্যু সময়ের সমান বা পরে হলে সেশন ইনভ্যালিড হবে
    if (user.passwordChangedAt) {
      const passwordChangedMs = new Date(user.passwordChangedAt).getTime();
      if (typeof payload.iatMs === "number") {
        if (passwordChangedMs >= payload.iatMs) {
          return null;
        }
      } else {
        const passwordChangedEpoch = Math.floor(passwordChangedMs / 1000);
        if (passwordChangedEpoch >= payload.iat) {
          return null;
        }
      }
    }

    return {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      mustChangePassword: user.mustChangePassword,
      batchId: user.batchId ? user.batchId.toString() : null,
      enrollmentId: user.enrollmentId ? user.enrollmentId.toString() : null,
      lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : null,
    };
  } catch {
    return null;
  }
}
