import { NextRequest, NextResponse } from "next/server"
import { objectIdSchema, guardianConsentSubmissionSchema, flattenZodFieldErrors } from "@/lib/enrollments/schemas"
import { submitGuardianConsent } from "@/lib/enrollments/service"
import { rateLimit } from "@/lib/enrollments/ratelimit"

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function POST(request: NextRequest, context: RouteContext) {
  const rateLimitRes = rateLimit(request, "POST /api/enrollments/[id]/guardian-consent", 20, 60 * 1000)
  if (rateLimitRes) return rateLimitRes

  const { id } = await context.params

  const idParsed = objectIdSchema.safeParse(id)
  if (!idParsed.success) {
    return NextResponse.json({ error: "INVALID_ID" }, { status: 400 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 })
  }

  const parsed = guardianConsentSubmissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_ERROR",
        fieldErrors: flattenZodFieldErrors(parsed.error),
      },
      { status: 400 }
    )
  }

  const result = await submitGuardianConsent(id, parsed.data)
  if (!result.ok) {
    switch (result.code) {
      case "NOT_FOUND":
        return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 })
      case "INVALID_TOKEN":
        return NextResponse.json({ error: "INVALID_TOKEN" }, { status: 401 })
      case "ALREADY_CONSENTED":
        return NextResponse.json({ error: "ALREADY_CONSENTED" }, { status: 409 })
      case "LINK_EXPIRED":
        return NextResponse.json({ error: "LINK_EXPIRED" }, { status: 410 })
      default:
        return NextResponse.json({ error: result.code }, { status: 400 })
    }
  }

  return NextResponse.json(result.data, { status: 200 })
}
