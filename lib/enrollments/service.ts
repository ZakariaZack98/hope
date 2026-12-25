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
        verified: input.studentAgreement.whatsappOtp.verified ?? false,
        ...(input.studentAgreement.whatsappOtp.verifiedAt && {
          verifiedAt: input.studentAgreement.whatsappOtp.verifiedAt,
        }),
        ...(input.studentAgreement.whatsappOtp.verificationId && {
          verificationId: input.studentAgreement.whatsappOtp.verificationId,
        }),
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

  const consentUrl = `${baseUrl.replace(/\/$/, "")}/enrol/consent?token=${rawToken}`
  const notifier = getConsentLinkNotifier()
  const notifyResult = await notifier.sendGuardianConsentLink({
    enrollmentId: _id,
    guardianPhoneNormalized: contactNumberNormalized,
    consentUrl,
    expiresAt: linkExpiresAt,
  })

  // Update delivery status and audit trail
  await repo.update(_id, (current) => {
    current.whatsappConsentWorkflow.deliveryStatus = notifyResult.deliveryStatus
    if (notifyResult.sentAt) {
      current.whatsappConsentWorkflow.linkSentAt = notifyResult.sentAt
    }
    if (notifyResult.error) {
      current.whatsappConsentWorkflow.lastError = notifyResult.error
    }
    current.auditTrail.push({
      event: "CONSENT_LINK_DISPATCHED",
      actor: "SYSTEM",
      at: new Date().toISOString(),
      summary: `Consent link dispatched via WhatsApp (${notifyResult.deliveryStatus})`,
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
    student: {
      fullName: savedDoc.student.fullName,
      schoolName: savedDoc.student.schoolName,
      classGrade: savedDoc.student.classGrade,
    },
    guardian: {
      fullName: savedDoc.guardian.fullName,
      relationship: savedDoc.guardian.relationship,
      contactNumberNormalized: savedDoc.guardian.contactNumberNormalized,
    },
    emergencyContact: {
      isDifferentFromGuardian: savedDoc.emergencyContact.isDifferentFromGuardian,
    },
    consultationSupport: {
      accompanyingPreference: savedDoc.consultationSupport.accompanyingPreference,
    },
    studentAgreement: savedDoc.studentAgreement,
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
    ...(process.env.NODE_ENV !== "production" && {
      guardianConsentPagePath: `/enrol/consent?token=${rawToken}`,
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
): Promise<{ ok: true; data: PublicConsentStatusDto } | { ok: false; code: "NOT_FOUND" }> {
  const repo = getEnrollmentRepository()
  const doc = await repo.findById(id)
  if (!doc) {
    return { ok: false, code: "NOT_FOUND" }
  }

  const tokenValid = rawToken
    ? verifyConsentToken(rawToken, doc.whatsappConsentWorkflow.consentTokenHash)
    : null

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
  const updatedDoc = await repo.update(id, (current) => {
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

  if (!updatedDoc) {
    return { ok: false, code: "NOT_FOUND" }
  }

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
