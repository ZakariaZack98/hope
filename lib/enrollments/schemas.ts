import { z } from "zod"

/**
 * ObjectId schema matching 24-char hex strings (case-insensitive)
 */
export const objectIdSchema = z.string().regex(/^[a-f0-9]{24}$/i, "Invalid ObjectId format")

/**
 * Phone number schema allowing optional +, digits, spaces, hyphens, parentheses; at least 10 digits.
 */
const phoneSchema = z
  .string()
  .regex(/^[\+\d\s\-\(\)]+$/, "Invalid phone number format")
  .refine((val) => val.replace(/\D/g, "").length >= 10, "Phone number must contain at least 10 digits")

/**
 * Date string schema (YYYY-MM-DD) representing a valid past date.
 */
const pastDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format, expected YYYY-MM-DD")
  .refine((val) => {
    const d = new Date(val)
    return !isNaN(d.getTime()) && d < new Date()
  }, "Date must be a valid past date")

/**
 * Schema for creating a new enrollment covering Parts 1–5.
 */
export const createEnrollmentSchema = z.object({
  student: z.object({
    fullName: z.string().min(2, "Full name must be at least 2 characters").max(120, "Full name cannot exceed 120 characters"),
    dateOfBirth: pastDateSchema,
    age: z.number().int("Age must be an integer").min(11, "Minimum age is 11").max(19, "Maximum age is 19"),
    schoolName: z.string().min(2, "School name must be at least 2 characters").max(160, "School name cannot exceed 160 characters"),
    classGrade: z.union([z.literal(8), z.literal(9)]),
  }),

  guardian: z.object({
    fullName: z.string().min(2, "Guardian full name must be at least 2 characters").max(120, "Guardian full name cannot exceed 120 characters"),
    relationship: z.string().min(2, "Relationship must be at least 2 characters").max(60, "Relationship cannot exceed 60 characters"),
    contactNumber: phoneSchema,
    email: z.string().trim().toLowerCase().email("Invalid email address format"),
    residentialAddressArea: z.string().min(4, "Residential address area must be at least 4 characters").max(300, "Residential address area cannot exceed 300 characters"),
  }),

  emergencyContact: z
    .object({
      isDifferentFromGuardian: z.boolean(),
      name: z.string().max(120, "Emergency contact name cannot exceed 120 characters").optional(),
      contactNumber: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.isDifferentFromGuardian) {
        if (!data.name || data.name.trim().length < 2) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Emergency contact name is required and must be at least 2 characters when different from guardian",
            path: ["name"],
          })
        }
        if (!data.contactNumber || !/^[\+\d\s\-\(\)]+$/.test(data.contactNumber) || data.contactNumber.replace(/\D/g, "").length < 10) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Emergency contact valid phone number (at least 10 digits) is required when different from guardian",
            path: ["contactNumber"],
          })
        }
      }
    }),

  consultationSupport: z.object({
    accompanyingPreference: z.enum(["parent", "guardian", "female_attendant"]),
    accessibilityMedicalSafeguardingNotes: z.string().max(1000, "Notes cannot exceed 1000 characters").optional(),
  }),

  studentAgreement: z.object({
    voluntaryJoin: z.literal(true, { message: "Must agree to voluntary join" }),
    understandsRoleAndCertificate: z.literal(true, { message: "Must understand role and certificate" }),
    whatsappOtp: z.object({
      method: z.literal("whatsapp_otp"),
      phoneE164: z.string().regex(/^\+[1-9]\d{1,14}$/, "Invalid E.164 phone number format"),
      verified: z.boolean().default(false),
      verifiedAt: z.string().datetime().optional(),
      verificationId: z.string().max(120).optional(),
    }),
    agreementDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid agreement date format, expected YYYY-MM-DD"),
  }),
})

/**
 * Schema for submitting guardian consent via secure token link.
 */
export const guardianConsentSubmissionSchema = z.object({
  token: z.string().min(20, "Token must be at least 20 characters"),
  consents: z.object({
    enrolmentAndPracticals: z.literal(true, { message: "Consent for enrolment and practicals is required" }),
    safeguardingAndSafetySharing: z.literal(true, { message: "Consent for safeguarding and safety sharing is required" }),
    medicalCampVolunteering: z.literal(true, { message: "Consent for medical camp volunteering is required" }),
    under18GynaecologistConsultation: z.literal(true, { message: "Consent for under 18 gynaecologist consultation is required" }),
    certificateAndNonClinicalScope: z.literal(true, { message: "Consent for certificate and non-clinical scope is required" }),
  }),
  guardianName: z.string().min(2, "Guardian name must be at least 2 characters").max(120, "Guardian name cannot exceed 120 characters"),
  consentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid consent date format, expected YYYY-MM-DD"),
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
