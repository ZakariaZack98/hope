import {
  EnrollmentDocument,
  CreateEnrollmentResponse,
  GuardianConsentResponse,
} from "./types"
import { CreateEnrollmentInput, GuardianConsentSubmissionInput } from "./schemas"
import {
  generateObjectIdHex,
  generateConsentToken,
  hashConsentToken,
  verifyConsentToken,
  normalizePhone,
  toPublicConsentStatusDto,
  PublicConsentStatusDto,
} from "./redaction"
import { getEnrollmentRepository } from "./repository"
import { getConsentLinkNotifier } from "./notifier"
import { sendGuardianConsentEmail } from "@/lib/notifications/email"

/**
 * Creates a new HOPE by AFF enrollment, generates a secure consent token,
 * persists the document, dispatches the WhatsApp consent notification link, and returns the response DTO.
 */
export async function createEnrollment(
  input: CreateEnrollmentInput,
  baseUrl: string
): Promise<CreateEnrollmentResponse> {
  const _id = generateObjectIdHex()
  const rawToken = generateConsentToken()
  const consentTokenHash = hashConsentToken(rawToken)
  const now = new Date().toISOString()
  
  // Link expires in 7 days
  const linkExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  const contactNumberNormalized = normalizePhone(input.guardian.contactNumber)

  const doc: EnrollmentDocument = {
    _id,
    programme: {
      code: "HOPE_AFF_16W",
      durationWeeks: 16,
      onlineClasses: 12,
      practicalTrainings: 4,
      campVolunteeringRequired: true,
    },
    status: "PENDING_GUARDIAN_CONSENT",
    applyForSponsoredSeat: input.applyForSponsoredSeat ?? false,
    student: {
      fullName: input.student.fullName,
      dateOfBirth: input.student.dateOfBirth,
      age: input.student.age,
      schoolName: input.student.schoolName,
      classGrade: input.student.classGrade,
    },
    guardian: {
      fullName: input.guardian.fullName,
      relationship: input.guardian.relationship,
      contactNumber: input.guardian.contactNumber,
      contactNumberNormalized,
      email: input.guardian.email,
      residentialAddressArea: input.guardian.residentialAddressArea,
    },
    emergencyContact: {
      isDifferentFromGuardian: input.emergencyContact.isDifferentFromGuardian,
      ...(input.emergencyContact.name && { name: input.emergencyContact.name }),
      ...(input.emergencyContact.contactNumber && { contactNumber: input.emergencyContact.contactNumber }),
    },
    consultationSupport: {
      accompanyingPreference: input.consultationSupport.accompanyingPreference,
      ...(input.consultationSupport.accessibilityMedicalSafeguardingNotes && {
        accessibilityMedicalSafeguardingNotes:
          input.consultationSupport.accessibilityMedicalSafeguardingNotes,
      }),
    },
    studentAgreement: {
      voluntaryJoin: true,
      understandsRoleAndCertificate: true,
      whatsappOtp: {
        method: "whatsapp_otp",
        phoneE164: input.studentAgreement.whatsappOtp.phoneE164,
        verified: false,
      },
      agreementDate: input.studentAgreement.agreementDate,
    },
    guardianConsent: {
      completed: false,
      consents: {
        enrolmentAndPracticals: false,
        safeguardingAndSafetySharing: false,
        medicalCampVolunteering: false,
        under18GynaecologistConsultation: false,
        certificateAndNonClinicalScope: false,
      },
    },
    whatsappConsentWorkflow: {
      consentTokenHash,
      linkSentAt: now,
      linkExpiresAt,
      deliveryStatus: "QUEUED",
    },
    auditTrail: [
      {
        event: "ENROLLMENT_CREATED",
        actor: "STUDENT",
        at: now,
        summary: "Enrollment created successfully",
      },
    ],
    createdAt: now,
    updatedAt: now,
  }

  const repo = getEnrollmentRepository()
  await repo.create(doc)

  const consentUrl = `${baseUrl.replace(/\/$/, "")}/enroll/consent/${_id}?token=${rawToken}`
  const notifier = getConsentLinkNotifier()
  const notifyResult = await notifier.sendGuardianConsentLink({
    enrollmentId: _id,
    guardianPhoneNormalized: contactNumberNormalized,
    consentUrl,
    expiresAt: linkExpiresAt,
  })

  // Send guardian consent link via SMTP email (never block enrollment if SMTP hiccups)
  let consentDeliveryStatus: "SENT" | "FAILED" = "FAILED"
  let consentLastSentAt: string | null = null
  try {
    const emailResult = await sendGuardianConsentEmail({
      to: input.guardian.email,
      studentName: input.student.fullName,
      consentUrl,
    })
    if (emailResult.ok) {
      consentDeliveryStatus = "SENT"
      consentLastSentAt = new Date().toISOString()
    }
  } catch {
    consentDeliveryStatus = "FAILED"
  }

  // Update delivery status and audit trail
  await repo.update(_id, (current) => {
    current.whatsappConsentWorkflow.deliveryStatus = notifyResult.deliveryStatus
    if (notifyResult.sentAt) {
      current.whatsappConsentWorkflow.linkSentAt = notifyResult.sentAt
    }
    if (notifyResult.error) {
      current.whatsappConsentWorkflow.lastError = notifyResult.error
    }
    current.consentDeliveryStatus = consentDeliveryStatus
    current.consentLastSentAt = consentLastSentAt
    current.auditTrail.push({
      event: consentDeliveryStatus === "SENT" ? "CONSENT_EMAIL_SENT" : "CONSENT_EMAIL_FAILED",
      actor: "SYSTEM",
      at: new Date().toISOString(),
      summary:
        consentDeliveryStatus === "SENT"
          ? "Guardian consent link email dispatched."
          : "Guardian consent link email could not be delivered.",
    })
    return current
  })

  const savedDoc = await repo.findById(_id)
  if (!savedDoc) {
    throw new Error("Failed to retrieve created enrollment")
  }

  const response: CreateEnrollmentResponse = {
    _id: savedDoc._id,
    programme: savedDoc.programme,
    status: savedDoc.status,
    applyForSponsoredSeat: savedDoc.applyForSponsoredSeat,
    consentDeliveryStatus: savedDoc.consentDeliveryStatus,
    consentLastSentAt: savedDoc.consentLastSentAt ?? null,
    student: {
      fullName: savedDoc.student.fullName,
      schoolName: savedDoc.student.schoolName,
      classGrade: savedDoc.student.classGrade,
    },
    guardian: {
      fullName: savedDoc.guardian.fullName,
      relationship: savedDoc.guardian.relationship,
    },
    emergencyContact: {
      isDifferentFromGuardian: savedDoc.emergencyContact.isDifferentFromGuardian,
    },
    consultationSupport: {
      accompanyingPreference: savedDoc.consultationSupport.accompanyingPreference,
    },
    studentAgreement: {
      ...savedDoc.studentAgreement,
      whatsappOtp: {
        ...savedDoc.studentAgreement.whatsappOtp,
        phoneE164: "***",
      },
    },
    guardianConsent: {
      completed: savedDoc.guardianConsent.completed,
      consents: savedDoc.guardianConsent.consents,
    },
    whatsappConsentWorkflow: {
      linkSentAt: savedDoc.whatsappConsentWorkflow.linkSentAt,
      linkExpiresAt: savedDoc.whatsappConsentWorkflow.linkExpiresAt,
      deliveryStatus: savedDoc.whatsappConsentWorkflow.deliveryStatus,
      lastError: savedDoc.whatsappConsentWorkflow.lastError,
    },
    auditTrail: savedDoc.auditTrail,
    createdAt: savedDoc.createdAt,
    updatedAt: savedDoc.updatedAt,
    ...(process.env.EXPOSE_MOCK_CONSENT_LINK === "true" && {
      guardianConsentPagePath: `/enroll/consent/${_id}?token=${rawToken}`,
    }),
  }

  return response
}

/**
 * Retrieves public consent status for an enrollment by ID, optionally verifying a raw consent token.
 */
export async function getConsentStatus(
  id: string,
  rawToken?: string
): Promise<
  | { ok: true; data: PublicConsentStatusDto }
  | { ok: false; code: "NOT_FOUND" | "INVALID_TOKEN" }
> {
  const repo = getEnrollmentRepository()
  const doc = await repo.findById(id)
  if (!doc) {
    return { ok: false, code: "NOT_FOUND" }
  }

  const tokenValid = rawToken
    ? verifyConsentToken(rawToken, doc.whatsappConsentWorkflow.consentTokenHash)
    : false

  if (!rawToken || !tokenValid) {
    return { ok: false, code: "INVALID_TOKEN" }
  }

  return {
    ok: true,
    data: toPublicConsentStatusDto(doc, tokenValid),
  }
}

/**
 * Submits guardian consent for an enrollment using a secure token.
 */
export async function submitGuardianConsent(
  id: string,
  input: GuardianConsentSubmissionInput
): Promise<
  | { ok: true; data: GuardianConsentResponse }
  | { ok: false; code: "NOT_FOUND" | "INVALID_TOKEN" | "ALREADY_CONSENTED" | "LINK_EXPIRED" }
> {
  const repo = getEnrollmentRepository()
  const doc = await repo.findById(id)
  if (!doc) {
    return { ok: false, code: "NOT_FOUND" }
  }

  const tokenValid = verifyConsentToken(input.token, doc.whatsappConsentWorkflow.consentTokenHash)
  if (!tokenValid) {
    return { ok: false, code: "INVALID_TOKEN" }
  }

  if (doc.guardianConsent.completed || doc.status === "CONSENTED") {
    return { ok: false, code: "ALREADY_CONSENTED" }
  }

  if (Date.now() > Date.parse(doc.whatsappConsentWorkflow.linkExpiresAt)) {
    return { ok: false, code: "LINK_EXPIRED" }
  }

  const consentTimestamp = new Date().toISOString()
  const updateResult = await repo.update(id, (current) => {
    if (current.status !== "PENDING_GUARDIAN_CONSENT" || current.guardianConsent.completed) {
      return { ok: false, code: "ALREADY_CONSENTED" }
    }
    current.status = "CONSENTED"
    current.guardianConsent = {
      completed: true,
      consents: { ...input.consents },
      guardianName: input.guardianName,
      consentDate: input.consentDate,
      consentedAt: consentTimestamp,
    }
    current.auditTrail.push({
      event: "GUARDIAN_CONSENT_SUBMITTED",
      actor: "GUARDIAN",
      at: consentTimestamp,
      summary: "Guardian consent successfully submitted",
    })
    return current
  })

  if (!updateResult) {
    return { ok: false, code: "NOT_FOUND" }
  }

  if (typeof updateResult === "object" && "ok" in updateResult && updateResult.ok === false) {
    return updateResult
  }

  const updatedDoc = updateResult as EnrollmentDocument

  return {
    ok: true,
    data: {
      completed: updatedDoc.guardianConsent.completed,
      consents: updatedDoc.guardianConsent.consents,
      guardianName: updatedDoc.guardianConsent.guardianName,
      consentDate: updatedDoc.guardianConsent.consentDate,
      consentedAt: updatedDoc.guardianConsent.consentedAt,
    },
  }
}
