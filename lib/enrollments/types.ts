/**
 * Enrollment Status Values
 */
export type EnrollmentStatus =
  | "PENDING_GUARDIAN_CONSENT"
  | "CONSENTED"
  | "LINK_EXPIRED"
  | "WITHDRAWN"
  | "REVIEW_REQUIRED"

/**
 * Accompanying Preference Values
 */
export type AccompanyingPreference = "parent" | "guardian" | "female_attendant"

/**
 * Class Grade Values
 */
export type ClassGrade = 8 | 9

/**
 * WhatsApp Delivery Status Values
 */
export type WhatsappDeliveryStatus = "QUEUED" | "SENT" | "MOCK_SENT" | "FAILED"

/**
 * Student Subdocument
 */
export interface StudentSubdocument {
  fullName: string
  dateOfBirth: string
  age: number
  schoolName: string
  classGrade: ClassGrade
}

/**
 * Guardian Subdocument
 */
export interface GuardianSubdocument {
  fullName: string
  relationship: string
  contactNumber: string
  contactNumberNormalized: string
  email: string
  residentialAddressArea: string
}

/**
 * Emergency Contact Subdocument
 */
export interface EmergencyContactSubdocument {
  isDifferentFromGuardian: boolean
  name?: string
  contactNumber?: string
}

/**
 * Consultation Support Subdocument
 */
export interface ConsultationSupportSubdocument {
  accompanyingPreference: AccompanyingPreference
  accessibilityMedicalSafeguardingNotes?: string
}

/**
 * Student Agreement Subdocument
 */
export interface StudentAgreementSubdocument {
  voluntaryJoin: true
  understandsRoleAndCertificate: true
  whatsappOtp: {
    method: "whatsapp_otp"
    phoneE164: string
    verified: boolean
    verifiedAt?: string
    verificationId?: string
  }
  agreementDate: string
}

/**
 * Guardian Consent Subdocument
 */
export interface GuardianConsentSubdocument {
  completed: boolean
  consents: {
    enrolmentAndPracticals: boolean
    safeguardingAndSafetySharing: boolean
    medicalCampVolunteering: boolean
    under18GynaecologistConsultation: boolean
    certificateAndNonClinicalScope: boolean
  }
  guardianName?: string
  consentDate?: string
  consentedAt?: string
}

/**
 * WhatsApp Consent Workflow Subdocument
 */
export interface WhatsappConsentWorkflowSubdocument {
  consentTokenHash: string
  linkSentAt?: string
  linkExpiresAt: string
  deliveryStatus: WhatsappDeliveryStatus
  lastError?: string
}

/**
 * Enrollment Audit Event
 */
export interface EnrollmentAuditEvent {
  event: string
  actor: string
  at: string
  summary: string
}

/**
 * Enrollment Document
 */
export interface EnrollmentDocument {
  _id: string
  programme: {
    code: "HOPE_AFF_16W"
    durationWeeks: 16
    onlineClasses: 12
    practicalTrainings: 4
    campVolunteeringRequired: true
  }
  status: EnrollmentStatus
  student: StudentSubdocument
  guardian: GuardianSubdocument
  emergencyContact: EmergencyContactSubdocument
  consultationSupport: ConsultationSupportSubdocument
  studentAgreement: StudentAgreementSubdocument
  guardianConsent: GuardianConsentSubdocument
  whatsappConsentWorkflow: WhatsappConsentWorkflowSubdocument
  auditTrail: EnrollmentAuditEvent[]
  createdAt: string
  updatedAt: string
}

/**
 * Public-safe response DTOs
 */

/**
 * Response DTO for creating an enrollment.
 * Excludes restricted fields from public response.
 */
export interface CreateEnrollmentResponse {
  _id: string
  programme: EnrollmentDocument["programme"]
  status: EnrollmentStatus
  student: Omit<StudentSubdocument, "dateOfBirth" | "age">
  guardian: Omit<GuardianSubdocument, "contactNumber" | "contactNumberNormalized" | "email" | "residentialAddressArea">
  emergencyContact: Omit<EmergencyContactSubdocument, "name" | "contactNumber">
  consultationSupport: Omit<ConsultationSupportSubdocument, "accessibilityMedicalSafeguardingNotes">
  studentAgreement: StudentAgreementSubdocument
  guardianConsent: Omit<GuardianConsentSubdocument, "guardianName" | "consentDate" | "consentedAt">
  whatsappConsentWorkflow: Omit<WhatsappConsentWorkflowSubdocument, "consentTokenHash">
  auditTrail: EnrollmentAuditEvent[]
  createdAt: string
  updatedAt: string
  guardianConsentPagePath?: string
}

/**
 * Response DTO for public consent status.
 * Excludes restricted fields from public response.
 */
export interface PublicConsentStatusDto {
  status: EnrollmentStatus
  consentTokenHash: string // Note: Included for consent verification purposes only
  linkExpiresAt: string
  deliveryStatus: WhatsappDeliveryStatus
}

/**
 * Response DTO for guardian consent.
 * Excludes restricted fields from public response.
 * JSDoc: Restricted fields - accessibilityMedicalSafeguardingNotes, raw phone numbers, email, address, dateOfBirth, consentTokenHash
 */
export interface GuardianConsentResponse {
  completed: boolean
  consents: EnrollmentDocument["guardianConsent"]["consents"]
  guardianName?: string
  consentDate?: string
  consentedAt?: string
  // NOTE: The following fields MUST NEVER appear in public responses:
  // - accessibilityMedicalSafeguardingNotes (in consultationSupport)
  // - Raw contact numbers (guardian.contactNumber, emergencyContact.contactNumber)
  // - Email addresses (guardian.email)
  // - Residential addresses (guardian.residentialAddressArea)
  // - dateOfBirth (student.dateOfBirth)
  // - consentTokenHash (whatsappConsentWorkflow.consentTokenHash)
}