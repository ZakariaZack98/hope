import { NextRequest, NextResponse } from "next/server"
import { AUTH_SECURITY_HEADERS } from "@/lib/auth/session"
import { createEnrollmentSchema, flattenZodFieldErrors } from "@/lib/enrollments/schemas"
import { createEnrollment } from "@/lib/enrollments/service"
import { rateLimit } from "@/lib/enrollments/ratelimit"

export async function POST(request: NextRequest) {
  const rateLimitRes = rateLimit(request, "POST /api/enrollments", 20, 60 * 1000)
  if (rateLimitRes) return rateLimitRes

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 })
  }

  const parsed = createEnrollmentSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_ERROR",
        fieldErrors: flattenZodFieldErrors(parsed.error),
      },
      { status: 400 }
    )
  }

  const baseUrl =
    process.env.NODE_ENV === "production"
      ? process.env.APP_BASE_URL
      : process.env.APP_BASE_URL || request.nextUrl.origin

  let normalizedBaseUrl: string | null = null
  if (baseUrl) {
    try {
      normalizedBaseUrl = new URL(baseUrl).origin
    } catch {
      normalizedBaseUrl = null
    }
  }

  if (!normalizedBaseUrl) {
    return NextResponse.json(
      { error: "MISCONFIGURED_APP_BASE_URL" },
      { status: 500, headers: AUTH_SECURITY_HEADERS }
    )
  }

  try {
    const result = await createEnrollment(parsed.data, normalizedBaseUrl)
    return NextResponse.json(result, { status: 201 })
  } catch {
    // SECURITY: Do not log request body, phone numbers, emails, or safeguarding notes.
    return NextResponse.json({ error: "INTERNAL_SERVER_ERROR" }, { status: 500 })
  }
}
