import { z } from "zod"

/**
 * ObjectId schema matching 24-char hex strings (case-insensitive)
 */
export const objectIdSchema = z.string().regex(/^[a-f0-9]{24}$/i, "Invalid ObjectId format")

/**
 * Normalizes a Bangladeshi phone number to canonical +8801XXXXXXXXX format,
 * or returns null if it is not a valid Bangladeshi mobile number.
 * Accepts: 01[3-9]XXXXXXXX, 8801[3-9]XXXXXXXX, +8801[3-9]XXXXXXXX
 */
export function normalizeBangladeshiPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "")
  if (/^01[3-9]\d{8}$/.test(digits)) {
    return `+88${digits}`
  }
  if (/^8801[3-9]\d{8}$/.test(digits)) {
    return `+${digits}`
  }
  return null
}

/**
 * Parses a date string in DDMMYYYY, DD/MM/YYYY, DD-MM-YYYY, or YYYY-MM-DD format.
 * Returns normalized ISO date (YYYY-MM-DD) and UTC Date object, or null if invalid.
 */
export function parseDateInput(raw: string): { iso: string; date: Date } | null {
  const trimmed = raw.trim()
  let day: number
  let month: number
  let year: number

  const dmyMatch = trimmed.match(/^(\d{2})[\/\-]?(\d{2})[\/\-]?(\d{4})$/)
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/)

  if (dmyMatch) {
    day = Number(dmyMatch[1])
    month = Number(dmyMatch[2])
    year = Number(dmyMatch[3])
  } else if (isoMatch) {
    year = Number(isoMatch[1])
    month = Number(isoMatch[2])
    day = Number(isoMatch[3])
  } else {
    return null
  }

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900) {
    return null
  }

  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null
  }

  const iso = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  return { iso, date }
}

/**
 * Calculates age in completed years from a Date object (UTC).
 */
export function calculateAgeFromDob(birthDate: Date): number {
  const today = new Date()
  let age = today.getUTCFullYear() - birthDate.getUTCFullYear()
  const monthDiff = today.getUTCMonth() - birthDate.getUTCMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getUTCDate() < birthDate.getUTCDate())) {
    age--
  }
  return age
}

const BD_PHONE_ERROR =
  "Enter a valid Bangladeshi mobile number (e.g. 01712345678 or +8801712345678)"

/**
 * Bangladeshi mobile phone schema accepting 01[3-9]XXXXXXXX or +8801[3-9]XXXXXXXX.
 */
const phoneSchema = z
  .string()
  .refine((val) => normalizeBangladeshiPhone(val) !== null, BD_PHONE_ERROR)

/**
 * Date string schema accepting DDMMYYYY / DD/MM/YYYY / DD-MM-YYYY (or ISO YYYY-MM-DD)
 * representing a valid past date.
 */
const pastDateSchema = z
  .string()
  .refine((val) => {
    const parsed = parseDateInput(val)
    return parsed !== null && parsed.date < new Date()
  }, "Enter a valid past date in DD/MM/YYYY format")

/**
 * Date string schema accepting DDMMYYYY / DD/MM/YYYY / DD-MM-YYYY (or ISO YYYY-MM-DD).
 */
const dateSchema = z
  .string()
  .refine((val) => parseDateInput(val) !== null, "Enter a valid date in DD/MM/YYYY format")

/**
 * Schema for creating a new enrollment covering Parts 1–5.
 */
export const createEnrollmentSchema = z
  .object({
    applyForSponsoredSeat: z.boolean().default(false),
    student: z.object({
      fullName: z
        .string()
        .min(2, "Full name must be at least 2 characters")
        .max(120, "Full name cannot exceed 120 characters"),
      dateOfBirth: pastDateSchema,
      age: z
        .number()
        .int("Age must be an integer")
        .min(11, "Minimum age is 11")
        .max(19, "Maximum age is 19"),
      schoolName: z
        .string()
        .min(2, "School name must be at least 2 characters")
        .max(160, "School name cannot exceed 160 characters"),
      classGrade: z.union([z.literal(8), z.literal(9)]),
    }),

    guardian: z.object({
      fullName: z
        .string()
        .min(2, "Guardian full name must be at least 2 characters")
        .max(120, "Guardian full name cannot exceed 120 characters"),
      relationship: z
        .string()
        .min(2, "Relationship must be at least 2 characters")
        .max(60, "Relationship cannot exceed 60 characters"),
      contactNumber: phoneSchema,
      email: z.string().trim().toLowerCase().email("Invalid email address format"),
      residentialAddressArea: z
        .string()
        .min(4, "Residential address area must be at least 4 characters")
        .max(300, "Residential address area cannot exceed 300 characters"),
    }),

    emergencyContact: z
      .object({
        isDifferentFromGuardian: z.boolean(),
        name: z
          .string()
          .max(120, "Emergency contact name cannot exceed 120 characters")
          .optional(),
        contactNumber: z.string().optional(),
      })
      .superRefine((data, ctx) => {
        if (data.isDifferentFromGuardian) {
          if (!data.name || data.name.trim().length < 2) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message:
                "Emergency contact name is required and must be at least 2 characters when different from guardian",
              path: ["name"],
            })
          }
          if (!data.contactNumber || normalizeBangladeshiPhone(data.contactNumber) === null) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: BD_PHONE_ERROR,
              path: ["contactNumber"],
            })
          }
        }
      }),

    consultationSupport: z.object({
      accompanyingPreference: z.enum(["parent", "guardian", "female_attendant"]),
      accessibilityMedicalSafeguardingNotes: z
        .string()
        .max(1000, "Notes cannot exceed 1000 characters")
        .optional(),
    }),

    studentAgreement: z.object({
      voluntaryJoin: z.literal(true, { message: "Must agree to voluntary join" }),
      understandsRoleAndCertificate: z.literal(true, {
        message: "Must understand role and certificate",
      }),
      whatsappOtp: z.object({
        method: z.literal("whatsapp_otp"),
        phoneE164: phoneSchema,
      }),
      agreementDate: dateSchema,
    }),
  })
  .superRefine((data, ctx) => {
    // 1. Flag DOB and age mismatch
    const parsedDob = parseDateInput(data.student.dateOfBirth)
    if (parsedDob) {
      const expectedAge = calculateAgeFromDob(parsedDob.date)
      if (expectedAge !== data.student.age) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Age (${data.student.age}) does not match date of birth (expected ${expectedAge})`,
          path: ["student", "age"],
        })
      }
    }

    // 2. Ensure emergency contact number does not match guardian or student WhatsApp number
    if (data.emergencyContact.isDifferentFromGuardian && data.emergencyContact.contactNumber) {
      const emergencyNorm = normalizeBangladeshiPhone(data.emergencyContact.contactNumber)
      const guardianNorm = normalizeBangladeshiPhone(data.guardian.contactNumber)
      const studentNorm = normalizeBangladeshiPhone(data.studentAgreement.whatsappOtp.phoneE164)

      if (emergencyNorm && guardianNorm && emergencyNorm === guardianNorm) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Emergency contact number cannot be the same as the guardian contact number",
          path: ["emergencyContact", "contactNumber"],
        })
      } else if (emergencyNorm && studentNorm && emergencyNorm === studentNorm) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Emergency contact number cannot be the same as the student WhatsApp number",
          path: ["emergencyContact", "contactNumber"],
        })
      }
    }
  })

/**
 * Date string schema for guardian consent accepting a valid date that is neither in the future
 * nor older than the 7-day link window.
 */
const consentDateSchema = z
  .string()
  .refine((val) => {
    const parsed = parseDateInput(val)
    if (!parsed) return false
    const now = Date.now()
    const consentTime = parsed.date.getTime()
    const maxAgeMs = 7 * 24 * 60 * 60 * 1000
    return consentTime <= now + 86400000 && consentTime >= now - (maxAgeMs + 86400000)
  }, "Consent date cannot be in the future or older than the 7-day link window")

/**
 * Schema for submitting guardian consent via secure token link.
 */
export const guardianConsentSubmissionSchema = z.object({
  token: z.string().min(20, "Token must be at least 20 characters"),
  consents: z.object({
    enrolmentAndPracticals: z.literal(true, {
      message: "Consent for enrolment and practicals is required",
    }),
    safeguardingAndSafetySharing: z.literal(true, {
      message: "Consent for safeguarding and safety sharing is required",
    }),
    medicalCampVolunteering: z.literal(true, {
      message: "Consent for medical camp volunteering is required",
    }),
    under18GynaecologistConsultation: z.literal(true, {
      message: "Consent for under 18 gynaecologist consultation is required",
    }),
    certificateAndNonClinicalScope: z.literal(true, {
      message: "Consent for certificate and non-clinical scope is required",
    }),
  }),
  guardianName: z
    .string()
    .min(2, "Guardian name must be at least 2 characters")
    .max(120, "Guardian name cannot exceed 120 characters"),
  consentDate: consentDateSchema,
})

/**
 * Inferred input type for creating an enrollment
 */
export type CreateEnrollmentInput = z.infer<typeof createEnrollmentSchema>

/**
 * Flattens a ZodError into dotted field paths (e.g. "student.fullName")
 * so nested form fields can display inline errors directly.
 */
export function flattenZodFieldErrors(error: z.ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_form"
    if (!fieldErrors[key]) {
      fieldErrors[key] = []
    }
    fieldErrors[key].push(issue.message)
  }
  return fieldErrors
}

/**
 * Inferred input type for guardian consent submission
 */
export type GuardianConsentSubmissionInput = z.infer<typeof guardianConsentSubmissionSchema>
