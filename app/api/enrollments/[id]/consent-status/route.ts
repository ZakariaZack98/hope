import { NextRequest, NextResponse } from "next/server"
import { objectIdSchema } from "@/lib/enrollments/schemas"
import { getConsentStatus } from "@/lib/enrollments/service"
import { rateLimit } from "@/lib/enrollments/ratelimit"

interface RouteContext {
  params: Promise<{
    id: string
  }>
}

export async function GET(request: NextRequest, context: RouteContext) {
  const rateLimitRes = rateLimit(request, "GET /api/enrollments/[id]/consent-status", 60, 60 * 1000)
  if (rateLimitRes) return rateLimitRes

  const { id } = await context.params

  const idParsed = objectIdSchema.safeParse(id)
  if (!idParsed.success) {
    return NextResponse.json({ error: "INVALID_ID" }, { status: 400 })
  }

  const token = request.nextUrl.searchParams.get("token") ?? undefined

  const result = await getConsentStatus(id, token)
  if (!result.ok) {
    if (result.code === "NOT_FOUND") {
      return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 })
    }
    return NextResponse.json({ error: result.code }, { status: 400 })
  }

  return NextResponse.json(result.data, { status: 200 })
}
