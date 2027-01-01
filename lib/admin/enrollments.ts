import crypto from "node:crypto";
import mongoose from "mongoose";
import type { NextRequest } from "next/server";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { getSessionUser } from "@/lib/auth/session";
import { hashPassword } from "@/lib/auth/password";
import { UserModel } from "@/lib/auth/userModel";
import { BatchModel } from "@/lib/batches/model";
import { releaseStudentBatchSeat } from "@/lib/batches/service";
import type { PublicUserDto } from "@/lib/auth/schemas";
import type { EnrollmentDocument, EnrollmentStatus } from "@/lib/enrollments/types";
import { generateConsentToken, hashConsentToken } from "@/lib/enrollments/redaction";
import { sendGuardianConsentEmail } from "@/lib/notifications/email";

type MongoEnrollmentDoc = Omit<EnrollmentDocument, "_id" | "linkedUserId"> & {
  _id: mongoose.Types.ObjectId;
  linkedUserId?: mongoose.Types.ObjectId | string | null;
};

const ENROLLMENT_STATUS_VALUES = [
  "PENDING_GUARDIAN_CONSENT",
  "CONSENTED",
  "APPROVED",
  "LINK_EXPIRED",
  "WITHDRAWN",
  "REVIEW_REQUIRED",
] as const;

export const adminListQuerySchema = z.object({
  status: z.enum(ENROLLMENT_STATUS_VALUES).optional(),
  search: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const adminUpdateEnrollmentSchema = z
  .object({
    status: z.enum(["WITHDRAWN", "REVIEW_REQUIRED"]),
    reason: z.string().trim().min(3, "Reason must be at least 3 characters").max(500),
  })
  .strict();

export const adminApproveEnrollmentSchema = z
  .object({
    loginEmail: z.string().trim().toLowerCase().email("Enter a valid login email").optional(),
  })
  .strict();

export interface AdminEnrollmentListItem {
  id: string;
  status: EnrollmentStatus;
  applyForSponsoredSeat: boolean;
  linkedUserId: string | null;
  studentFullName: string;
  classGrade: 8 | 9;
  schoolName: string;
  guardianFullName: string;
  guardianConsentCompleted: boolean;
  consentDeliveryStatus: "SENT" | "FAILED" | null;
  consentLastSentAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminLinkedUserSummary {
  id: string;
  email: string;
  role: "ADMIN" | "STUDENT";
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt: string | null;
}

export interface AdminEnrollmentDetail {
  id: string;
  programme: EnrollmentDocument["programme"];
  status: EnrollmentStatus;
  applyForSponsoredSeat: boolean;
  linkedUserId: string | null;
  student: EnrollmentDocument["student"];
  guardian: Omit<EnrollmentDocument["guardian"], "contactNumberNormalized">;
  emergencyContact: EnrollmentDocument["emergencyContact"];
  consultationSupport: EnrollmentDocument["consultationSupport"]; // Admin-only: includes safeguarding notes
  studentAgreement: EnrollmentDocument["studentAgreement"];
  guardianConsent: EnrollmentDocument["guardianConsent"];
  whatsappConsentWorkflow: Omit<EnrollmentDocument["whatsappConsentWorkflow"], "consentTokenHash">;
  auditTrail: EnrollmentDocument["auditTrail"];
  linkedUser: AdminLinkedUserSummary | null;
  consentDeliveryStatus: "SENT" | "FAILED" | null;
  consentLastSentAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OneTimeCredentialsPayload {
  loginUrl: string;
  email: string;
  temporaryPassword: string;
  whatsappHandoffMessage: string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const OBJECT_ID_HEX_RE = /^[a-f0-9]{24}$/i;

function toObjectId(id: string): mongoose.Types.ObjectId | null {
  if (!OBJECT_ID_HEX_RE.test(id)) return null;
  return new mongoose.Types.ObjectId(id);
}

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * মিউটেটিং অ্যাডমিন রিকোয়েস্টের জন্য exact same-origin যাচাই করে (CSRF প্রতিরোধে)।
 * POST/PUT/PATCH/DELETE রিকোয়েস্টে Origin হেডার না থাকলে তা প্রত্যাখ্যান করা হয়।
 */
export function hasValidOrigin(request: NextRequest): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite === "cross-site") return false;

  const origin = request.headers.get("origin");
  if (!origin) {
    return !MUTATING_METHODS.has(request.method.toUpperCase());
  }

  const configuredBase = process.env.APP_BASE_URL;
  let configuredOrigin: string | null = null;
  if (configuredBase) {
    try {
      configuredOrigin = new URL(configuredBase).origin;
    } catch {
      configuredOrigin = null;
    }
  }

  // প্রোডাকশনে APP_BASE_URL অনুপস্থিত বা অবৈধ হলে fail-closed
  if (process.env.NODE_ENV === "production") {
    return configuredOrigin !== null && origin === configuredOrigin;
  }

  // ডেভেলপমেন্টে APP_BASE_URL অথবা বর্তমান রিকোয়েস্টের exact same-origin অনুমোদন করা হয়
  return origin === request.nextUrl.origin || (configuredOrigin !== null && origin === configuredOrigin);
}

async function getEnrollmentsCollection() {
  const conn = await connectMongo();
  const db = conn.connection.db;
  if (!db) {
    throw new Error("MongoDB database instance is not available");
  }
  return db.collection<MongoEnrollmentDoc>("enrollments");
}

/**
 * Verifies authenticated ADMIN session (with completed password change) against MongoDB.
 */
export async function requireAdmin(): Promise<
  { ok: true; user: PublicUserDto } | { ok: false; status: 401 | 403 }
> {
  const user = await getSessionUser();
  if (!user) return { ok: false, status: 401 };
  if (user.role !== "ADMIN" || user.mustChangePassword) {
    return { ok: false, status: 403 };
  }
  return { ok: true, user };
}

/**
 * Lists enrollments with filtering, search, pagination, and strict projection
 * (never returns safeguarding notes or consent token hashes in list results).
 */
export async function listAdminEnrollments(
  input: z.infer<typeof adminListQuerySchema>
): Promise<{
  items: AdminEnrollmentListItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}> {
  const col = await getEnrollmentsCollection();
  const filter: Record<string, unknown> = {};

  if (input.status) {
    filter.status = input.status;
  }

  if (input.search) {
    const q = input.search.trim();
    const qObjectId = toObjectId(q);
    if (qObjectId) {
      filter._id = qObjectId;
    } else {
      filter["student.fullName"] = { $regex: escapeRegex(q), $options: "i" };
    }
  }

  const skip = (input.page - 1) * input.limit;

  const [rows, total] = await Promise.all([
    col
      .find(filter, {
        projection: {
          status: 1,
          applyForSponsoredSeat: 1,
          linkedUserId: 1,
          "student.fullName": 1,
          "student.classGrade": 1,
          "student.schoolName": 1,
          "guardian.fullName": 1,
          "guardianConsent.completed": 1,
          consentDeliveryStatus: 1,
          consentLastSentAt: 1,
          createdAt: 1,
          updatedAt: 1,
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(input.limit)
      .toArray(),
    col.countDocuments(filter),
  ]);

  const items: AdminEnrollmentListItem[] = rows.map((row) => ({
    id: row._id.toString(),
    status: row.status,
    applyForSponsoredSeat: Boolean(row.applyForSponsoredSeat),
    linkedUserId: row.linkedUserId ? String(row.linkedUserId) : null,
    studentFullName: row.student.fullName,
    classGrade: row.student.classGrade,
    schoolName: row.student.schoolName,
    guardianFullName: row.guardian.fullName,
    guardianConsentCompleted: Boolean(row.guardianConsent?.completed),
    consentDeliveryStatus: row.consentDeliveryStatus ?? null,
    consentLastSentAt: row.consentLastSentAt ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }));

  return {
    items,
    page: input.page,
    limit: input.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / input.limit)),
  };
}

/**
 * Fetches full admin-authorized enrollment detail, including safeguarding notes
 * (NEVER exposes consentTokenHash).
 */
export async function getAdminEnrollmentDetail(
  id: string
): Promise<AdminEnrollmentDetail | null> {
  const objectId = toObjectId(id);
  if (!objectId) return null;

  const col = await getEnrollmentsCollection();
  const doc = await col.findOne(
    { _id: objectId },
    {
      projection: {
        "whatsappConsentWorkflow.consentTokenHash": 0,
        "guardian.contactNumberNormalized": 0,
      },
    }
  );

  if (!doc) return null;

  let linkedUser: AdminLinkedUserSummary | null = null;
  const linkedUserObjectId = doc.linkedUserId ? toObjectId(String(doc.linkedUserId)) : null;
  if (linkedUserObjectId) {
    const u = (await UserModel.findById(linkedUserObjectId)
      .select("email role isActive mustChangePassword lastLoginAt")
      .lean()) as {
      _id: mongoose.Types.ObjectId;
      email: string;
      role: "ADMIN" | "STUDENT";
      isActive: boolean;
      mustChangePassword: boolean;
      lastLoginAt?: Date | null;
    } | null;

    if (u) {
      linkedUser = {
        id: u._id.toString(),
        email: u.email,
        role: u.role,
        isActive: Boolean(u.isActive),
        mustChangePassword: Boolean(u.mustChangePassword),
        lastLoginAt: u.lastLoginAt ? new Date(u.lastLoginAt).toISOString() : null,
      };
    }
  }

  return {
    id: doc._id.toString(),
    programme: doc.programme,
    status: doc.status,
    applyForSponsoredSeat: Boolean(doc.applyForSponsoredSeat),
    linkedUserId: doc.linkedUserId ? String(doc.linkedUserId) : null,
    student: doc.student,
    guardian: doc.guardian,
    emergencyContact: doc.emergencyContact,
    consultationSupport: doc.consultationSupport,
    studentAgreement: doc.studentAgreement,
    guardianConsent: doc.guardianConsent,
    whatsappConsentWorkflow: {
      linkSentAt: doc.whatsappConsentWorkflow.linkSentAt,
      linkExpiresAt: doc.whatsappConsentWorkflow.linkExpiresAt,
      deliveryStatus: doc.whatsappConsentWorkflow.deliveryStatus,
      lastError: doc.whatsappConsentWorkflow.lastError,
    },
    auditTrail: doc.auditTrail ?? [],
    linkedUser,
    consentDeliveryStatus: doc.consentDeliveryStatus ?? null,
    consentLastSentAt: doc.consentLastSentAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

/**
 * Atomically transitions a CONSENTED enrollment to APPROVED and provisions
 * a linked STUDENT account with a one-time temporary password (never stored/logged).
 */
export async function approveAndProvisionEnrollment(
  id: string,
  adminUser: PublicUserDto,
  input: z.infer<typeof adminApproveEnrollmentSchema>,
  origin: string
): Promise<
  | {
      ok: true;
      enrollmentId: string;
      status: "APPROVED";
      linkedUserId: string;
      credentials: OneTimeCredentialsPayload;
    }
  | {
      ok: false;
      code:
        | "INVALID_ID"
        | "NOT_FOUND"
        | "ALREADY_APPROVED"
        | "CONSENT_REQUIRED"
        | "EMAIL_ALREADY_EXISTS";
      message: string;
    }
> {
  const objectId = toObjectId(id);
  if (!objectId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid enrollment ID." };
  }

  const col = await getEnrollmentsCollection();
  const now = new Date().toISOString();

  // Atomic conditional transition: enforces full dual consent gate and prevents double-approval races
  const claimed = await col.findOneAndUpdate(
    {
      _id: objectId,
      status: "CONSENTED",
      "guardianConsent.completed": true,
      "guardianConsent.consents.enrolmentAndPracticals": true,
      "guardianConsent.consents.safeguardingAndSafetySharing": true,
      "guardianConsent.consents.medicalCampVolunteering": true,
      "guardianConsent.consents.under18GynaecologistConsultation": true,
      "guardianConsent.consents.certificateAndNonClinicalScope": true,
      "guardianConsent.guardianName": { $exists: true, $type: "string", $ne: "" },
      "guardianConsent.consentDate": { $exists: true, $type: "string", $ne: "" },
      "studentAgreement.voluntaryJoin": true,
      "studentAgreement.understandsRoleAndCertificate": true,
      $or: [{ linkedUserId: null }, { linkedUserId: { $exists: false } }],
    },
    {
      $set: { status: "APPROVED", updatedAt: now },
      $push: {
        auditTrail: {
          event: "ENROLLMENT_APPROVED",
          actor: `ADMIN:${adminUser.id}`,
          at: now,
          summary: "Enrollment approved by admin; provisioning student account.",
        },
      },
    },
    { returnDocument: "after" }
  );

  if (!claimed) {
    const existing = await col.findOne(
      { _id: objectId },
      { projection: { status: 1, linkedUserId: 1, "guardianConsent.completed": 1 } }
    );
    if (!existing) {
      return { ok: false, code: "NOT_FOUND", message: "Enrollment not found." };
    }
    if (existing.status === "APPROVED" || existing.linkedUserId) {
      return {
        ok: false,
        code: "ALREADY_APPROVED",
        message: "This enrollment has already been approved.",
      };
    }
    return {
      ok: false,
      code: "CONSENT_REQUIRED",
      message: "Enrollment requires completed student assent and all 5 guardian consents before approval.",
    };
  }

  const loginEmail = (input.loginEmail || claimed.guardian.email).trim().toLowerCase();
  const tempPassword = crypto.randomBytes(12).toString("base64url");
  const passwordHash = await hashPassword(tempPassword);

  let createdUserObjectId: mongoose.Types.ObjectId;
  try {
    const createdUser = await UserModel.create({
      email: loginEmail,
      fullName: claimed.student.fullName,
      role: "STUDENT",
      enrollmentId: objectId,
      batchId: null,
      passwordHash,
      mustChangePassword: true,
      isActive: true,
      lastLoginAt: null,
      passwordChangedAt: null,
    });
    createdUserObjectId = createdUser._id as mongoose.Types.ObjectId;
  } catch (err: unknown) {
    // Scoped rollback: only revert if still APPROVED without a linked user (never clobber concurrent WITHDRAWN)
    await col.updateOne(
      {
        _id: objectId,
        status: "APPROVED",
        $or: [{ linkedUserId: null }, { linkedUserId: { $exists: false } }],
      },
      {
        $set: { status: "CONSENTED", updatedAt: new Date().toISOString() },
        $push: {
          auditTrail: {
            event: "PROVISIONING_ROLLED_BACK",
            actor: "SYSTEM",
            at: new Date().toISOString(),
            summary: "Student account provisioning failed; reverted to CONSENTED.",
          },
        },
      }
    );

    const mongoErr = err as { code?: number; keyPattern?: Record<string, unknown> };
    if (mongoErr?.code === 11000) {
      if (mongoErr.keyPattern?.enrollmentId) {
        return {
          ok: false,
          code: "ALREADY_APPROVED",
          message: "A student account already exists for this enrollment.",
        };
      }
      return {
        ok: false,
        code: "EMAIL_ALREADY_EXISTS",
        message: "That login email is already in use. Provide a unique student login email.",
      };
    }
    throw err;
  }

  const createdUserId = createdUserObjectId.toString();
  const provisionedAt = new Date().toISOString();
  await col.updateOne(
    { _id: objectId },
    {
      $set: { linkedUserId: createdUserObjectId, updatedAt: provisionedAt },
      $push: {
        auditTrail: {
          event: "STUDENT_ACCOUNT_PROVISIONED",
          actor: `ADMIN:${adminUser.id}`,
          at: provisionedAt,
          summary: "Student account created with temporary password (mustChangePassword=true).",
        },
      },
    }
  );

  const loginUrl = `${origin.replace(/\/$/, "")}/login`;
  const whatsappHandoffMessage = [
    `HOPE by AFF — Account Ready`,
    `Student: ${claimed.student.fullName} (Class ${claimed.student.classGrade})`,
    `Login URL: ${loginUrl}`,
    `Email / Login ID: ${loginEmail}`,
    `Temporary Password: ${tempPassword}`,
    ``,
    `Please log in and change your temporary password on first sign-in.`,
  ].join("\n");

  return {
    ok: true,
    enrollmentId: id,
    status: "APPROVED",
    linkedUserId: createdUserId,
    credentials: {
      loginUrl,
      email: loginEmail,
      temporaryPassword: tempPassword,
      whatsappHandoffMessage,
    },
  };
}

/**
 * Safely updates enrollment status to WITHDRAWN or REVIEW_REQUIRED while
 * enforcing allowed transitions, preserving consent/audit history, and
 * soft-deactivating the linked STUDENT account on withdrawal.
 */
export async function updateAdminEnrollmentStatus(
  id: string,
  adminUser: PublicUserDto,
  input: z.infer<typeof adminUpdateEnrollmentSchema>
): Promise<
  | { ok: true; status: EnrollmentStatus }
  | { ok: false; code: "INVALID_ID" | "NOT_FOUND" | "INVALID_TRANSITION" }
> {
  const objectId = toObjectId(id);
  if (!objectId) return { ok: false, code: "INVALID_ID" };

  const col = await getEnrollmentsCollection();
  const now = new Date().toISOString();

  const updated = await col.findOneAndUpdate(
    { _id: objectId, status: { $nin: ["WITHDRAWN", input.status] } },
    {
      $set: { status: input.status, updatedAt: now },
      $push: {
        auditTrail: {
          event: "STATUS_CHANGED",
          actor: `ADMIN:${adminUser.id}`,
          at: now,
          summary: `Status updated to ${input.status}: ${input.reason}`,
        },
      },
    },
    { returnDocument: "after", projection: { status: 1, linkedUserId: 1 } }
  );

  if (!updated) {
    const existing = await col.findOne({ _id: objectId }, { projection: { status: 1 } });
    if (!existing) return { ok: false, code: "NOT_FOUND" };
    return { ok: false, code: "INVALID_TRANSITION" };
  }

  // Soft-deactivate linked STUDENT account whenever an enrollment is withdrawn
  if (input.status === "WITHDRAWN" && updated.linkedUserId) {
    const linkedUserObjectId = toObjectId(String(updated.linkedUserId));
    if (linkedUserObjectId) {
      // ট্রানজ্যাকশনের মাধ্যমে isActive: false, batchId: null ও studentCount ডিক্রিমেন্ট একসাথে সম্পন্ন করা
      let deactivated = false;
      let releasedBatchId: string | null = null;
      const session = await mongoose.startSession();
      try {
        await session.withTransaction(async () => {
          deactivated = false;
          releasedBatchId = null;
          const previous = await UserModel.findOneAndUpdate(
            { _id: linkedUserObjectId, role: "STUDENT", isActive: true },
            { $set: { isActive: false, batchId: null } },
            { returnDocument: "before", projection: { batchId: 1 }, session }
          ).lean<{ batchId?: mongoose.Types.ObjectId | null } | null>();

          if (!previous) return;

          deactivated = true;
          if (previous.batchId) {
            await BatchModel.updateOne(
              { _id: previous.batchId, studentCount: { $gt: 0 } },
              { $inc: { studentCount: -1 } },
              { session }
            );
            releasedBatchId = previous.batchId.toString();
          }
        });
      } finally {
        await session.endSession();
      }

      if (!deactivated) {
        // আগেই নিষ্ক্রিয় থাকলে স্টেল batchId পরিষ্কার করা
        ({ releasedBatchId } = await releaseStudentBatchSeat(linkedUserObjectId));
      }

      if (deactivated || releasedBatchId) {
        const deactivatedAt = new Date().toISOString();
        const seatNote = releasedBatchId ? ` Batch seat released (${releasedBatchId}).` : "";
        await col.updateOne(
          { _id: objectId },
          {
            $set: { updatedAt: deactivatedAt },
            $push: {
              auditTrail: {
                event: "STUDENT_ACCOUNT_DEACTIVATED",
                actor: `ADMIN:${adminUser.id}`,
                at: deactivatedAt,
                summary: `Linked student account soft-deactivated due to enrollment withdrawal.${seatNote}`,
              },
            },
          }
        );
      }
    }
  }

  return { ok: true, status: updated.status };
}

/**
 * Soft-deactivates the linked STUDENT user without deleting any user, consent, or audit records.
 */
export async function deactivateLinkedStudentUser(
  id: string,
  adminUser: PublicUserDto
): Promise<
  | { ok: true; linkedUserId: string; isActive: false }
  | { ok: false; code: "INVALID_ID" | "NOT_FOUND" | "NO_LINKED_USER" | "ALREADY_DEACTIVATED" }
> {
  const objectId = toObjectId(id);
  if (!objectId) return { ok: false, code: "INVALID_ID" };

  const col = await getEnrollmentsCollection();
  const doc = await col.findOne({ _id: objectId }, { projection: { linkedUserId: 1 } });
  if (!doc) return { ok: false, code: "NOT_FOUND" };
  const linkedUserObjectId = doc.linkedUserId ? toObjectId(String(doc.linkedUserId)) : null;
  if (!linkedUserObjectId) {
    return { ok: false, code: "NO_LINKED_USER" };
  }

  // ট্রানজ্যাকশনের মাধ্যমে isActive: false, batchId: null ও studentCount ডিক্রিমেন্ট একসাথে সম্পন্ন করা
  let deactivated = false;
  let releasedBatchId: string | null = null;
  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      deactivated = false;
      releasedBatchId = null;
      const previous = await UserModel.findOneAndUpdate(
        { _id: linkedUserObjectId, role: "STUDENT", isActive: true },
        { $set: { isActive: false, batchId: null } },
        { returnDocument: "before", projection: { batchId: 1 }, session }
      ).lean<{ batchId?: mongoose.Types.ObjectId | null } | null>();

      if (!previous) return;

      deactivated = true;
      if (previous.batchId) {
        await BatchModel.updateOne(
          { _id: previous.batchId, studentCount: { $gt: 0 } },
          { $inc: { studentCount: -1 } },
          { session }
        );
        releasedBatchId = previous.batchId.toString();
      }
    });
  } finally {
    await session.endSession();
  }

  if (!deactivated) {
    return { ok: false, code: "ALREADY_DEACTIVATED" };
  }
  const seatNote = releasedBatchId ? ` Batch seat released (${releasedBatchId}).` : "";

  const now = new Date().toISOString();
  await col.updateOne(
    { _id: objectId },
    {
      $set: { updatedAt: now },
      $push: {
        auditTrail: {
          event: "STUDENT_ACCOUNT_DEACTIVATED",
          actor: `ADMIN:${adminUser.id}`,
          at: now,
          summary: `Linked student account soft-deactivated (isActive=false).${seatNote}`,
        },
      },
    }
  );

  return { ok: true, linkedUserId: linkedUserObjectId.toString(), isActive: false };
}

/**
 * পেন্ডিং/এক্সপায়ার্ড এনরলমেন্টের জন্য নতুন কনসেন্ট টোকেন তৈরি করে
 * গার্ডিয়ানের ইমেইলে আবার কনসেন্ট লিংক পাঠায়। কখনো raw token রিটার্ন বা লগ করে না।
 */
export async function resendGuardianConsentEmail(
  id: string,
  adminUser: PublicUserDto,
  baseUrl: string
): Promise<
  | {
      ok: true;
      consentDeliveryStatus: "SENT" | "FAILED";
      consentLastSentAt: string | null;
      linkExpiresAt: string;
    }
  | {
      ok: false;
      code: "INVALID_ID" | "NOT_FOUND" | "NOT_PENDING_CONSENT";
      message: string;
    }
> {
  const objectId = toObjectId(id);
  if (!objectId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid enrollment ID." };
  }

  const col = await getEnrollmentsCollection();
  const doc = await col.findOne(
    { _id: objectId },
    {
      projection: {
        status: 1,
        "student.fullName": 1,
        "guardian.email": 1,
        "guardianConsent.completed": 1,
      },
    }
  );

  if (!doc) {
    return { ok: false, code: "NOT_FOUND", message: "Enrollment not found." };
  }

  if (
    doc.guardianConsent?.completed ||
    (doc.status !== "PENDING_GUARDIAN_CONSENT" && doc.status !== "LINK_EXPIRED")
  ) {
    return {
      ok: false,
      code: "NOT_PENDING_CONSENT",
      message: "Consent email can only be resent while guardian consent is pending or expired.",
    };
  }

  const rawToken = generateConsentToken();
  const consentTokenHash = hashConsentToken(rawToken);
  const nowIso = new Date().toISOString();
  const linkExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  const consentUrl = `${baseUrl.replace(/\/$/, "")}/enroll/consent/${id}?token=${rawToken}`;

  let consentDeliveryStatus: "SENT" | "FAILED" = "FAILED";
  let consentLastSentAt: string | null = null;

  try {
    const emailRes = await sendGuardianConsentEmail({
      to: doc.guardian.email,
      studentName: doc.student.fullName,
      consentUrl,
    });
    if (emailRes.ok) {
      consentDeliveryStatus = "SENT";
      consentLastSentAt = new Date().toISOString();
    }
  } catch {
    consentDeliveryStatus = "FAILED";
  }

  await col.updateOne(
    { _id: objectId },
    {
      $set: {
        status: "PENDING_GUARDIAN_CONSENT",
        "whatsappConsentWorkflow.consentTokenHash": consentTokenHash,
        "whatsappConsentWorkflow.linkExpiresAt": linkExpiresAt,
        consentDeliveryStatus,
        consentLastSentAt,
        updatedAt: nowIso,
      },
      $push: {
        auditTrail: {
          event:
            consentDeliveryStatus === "SENT"
              ? "CONSENT_EMAIL_RESENT"
              : "CONSENT_EMAIL_RESEND_FAILED",
          actor: `ADMIN:${adminUser.id}`,
          at: nowIso,
          summary:
            consentDeliveryStatus === "SENT"
              ? "Fresh consent link generated and emailed to guardian."
              : "Fresh consent link generated, but email delivery failed.",
        },
      },
    }
  );

  return {
    ok: true,
    consentDeliveryStatus,
    consentLastSentAt,
    linkExpiresAt,
  };
}
