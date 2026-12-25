import { NextRequest, NextResponse } from "next/server"
import { getEnrollmentRepository } from "@/lib/enrollments/repository"
import type { EnrollmentDocument } from "@/lib/enrollments/types"

export async function GET() {
  try {
    const repo = getEnrollmentRepository()
    const all = await repo.getAll()

    return NextResponse.json({
      count: all.length,
      enrollments: all.map((doc: EnrollmentDocument) => ({
        _id: doc._id,
        status: doc.status,
        programme: doc.programme,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
        // Include only safe fields - exclude sensitive PII
        student: {
          fullName: doc.student.fullName,
          age: doc.student.age,
          classGrade: doc.student.classGrade,
        },
        guardian: {
          fullName: doc.guardian.fullName,
        },
        whatsappConsentWorkflow: {
          deliveryStatus: doc.whatsappConsentWorkflow.deliveryStatus,
          linkExpiresAt: doc.whatsappConsentWorkflow.linkExpiresAt,
        },
        auditTrailCount: doc.auditTrail.length,
      })),
    })
  } catch (error) {
    console.error("❌ Debug endpoint error:", error)
    return NextResponse.json(
      { error: "FAILED_TO_FETCH" },
      { status: 500 }
    )
  }
}
