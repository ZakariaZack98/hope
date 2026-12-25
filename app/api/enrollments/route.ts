import { NextRequest, NextResponse } from "next/server"
import { createEnrollmentSchema, flattenZodFieldErrors } from "@/lib/enrollments/schemas"
import { createEnrollment } from "@/lib/enrollments/service"

export async function POST(request: NextRequest) {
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

  const baseUrl = request.nextUrl.origin

  try {
    const result = await createEnrollment(parsed.data, baseUrl)
    return NextResponse.json(result, { status: 201 })
  } catch {
    // SECURITY: Do not log request body, phone numbers, emails, or safeguarding notes.
    return NextResponse.json({ error: "INTERNAL_SERVER_ERROR" }, { status: 500 })
  }
}
