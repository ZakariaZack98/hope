import crypto from "crypto"
import { EnrollmentDocument, EnrollmentStatus, ClassGrade } from "./types"

/**
 * Public-safe response DTO for consent status.
 */
export interface PublicConsentStatusDto {
  id: string
  status: EnrollmentStatus
  studentFirstName: string
  classGrade: ClassGrade
  submittedAt: string
  guardianConsentCompleted: boolean
  guardianConsentDate?: string
  linkExpiresAt: string
  tokenValid: boolean | null
}

/**
 * Generates a 24-character hex string compatible with MongoDB ObjectId.
 */
export function generateObjectIdHex(): string {
  return crypto.randomBytes(12).toString("hex")
}

/**
 * Generates a secure random consent token (32 bytes encoded in base64url).
 */
export function generateConsentToken(): string {
  return crypto.randomBytes(32).toString("base64url")
}

/**
 * Computes the SHA-256 hex digest of a raw consent token.
 */
export function hashConsentToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex")
}

/**
 * Verifies a raw consent token against a stored SHA-256 hash using timing-safe comparison.
 * Returns false if lengths do not match or hashes differ.
 */
export function verifyConsentToken(rawToken: string, storedHash: string): boolean {
  if (!rawToken || !storedHash) {
    return false
  }
  const computedHash = hashConsentToken(rawToken)
  const bufA = Buffer.from(computedHash, "hex")
  const bufB = Buffer.from(storedHash, "hex")

  if (bufA.length !== bufB.length) {
    return false
  }

  return crypto.timingSafeEqual(bufA, bufB)
}

/**
 * Normalizes a phone number by trimming and stripping spaces, hyphens, and parentheses,
 * while preserving an optional leading '+' and digits.
 */
export function normalizePhone(raw: string): string {
  if (!raw) return ""
  const trimmed = raw.trim()
  const hasPlus = trimmed.startsWith("+")
  const digits = trimmed.replace(/\D/g, "")
  return hasPlus ? "+" + digits : digits
}

/**
 * Extracts the first whitespace-separated token from a full name (first name).
 */
export function extractFirstName(fullName: string): string {
  if (!fullName) return ""
  return fullName.trim().split(/\s+/)[0] || ""
}

/**
 * Converts an EnrollmentDocument to a PublicConsentStatusDto using a strict allowlist.
 * 
 * INTENTIONAL EXCLUSIONS:
 * The following sensitive PII and confidential data are intentionally excluded to protect participant privacy,
 * comply with data protection regulations (GDPR/privacy), safeguard minors, and reduce attack surface:
 * - accessibilityMedicalSafeguardingNotes (sensitive health and safeguarding information)
 * - dateOfBirth (sensitive personal data of a minor)
 * - schoolName (identifying institutional location)
 * - residentialAddressArea (location PII)
 * - email (guardian contact PII)
 * - contactNumber / contactNumberNormalized (guardian and emergency contact phone numbers)
 * - consentTokenHash (internal security hash)
 */
export function toPublicConsentStatusDto(
  doc: EnrollmentDocument,
  tokenValid: boolean | null
): PublicConsentStatusDto {
  return {
    id: doc._id,
    status: doc.status,
    studentFirstName: extractFirstName(doc.student.fullName),
    classGrade: doc.student.classGrade,
    submittedAt: doc.createdAt,
    guardianConsentCompleted: doc.guardianConsent.completed,
    ...(doc.guardianConsent.consentDate && { guardianConsentDate: doc.guardianConsent.consentDate }),
    linkExpiresAt: doc.whatsappConsentWorkflow.linkExpiresAt,
    tokenValid,
  }
}
