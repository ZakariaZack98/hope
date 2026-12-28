/**
 * ফাইল: lib/certificates/service.ts
 * বিবরণ: সার্টিফিকেট ইস্যু (ট্রানজাকশনসহ), সফট-রিভোক, অ্যাডমিন লিস্ট, স্টুডেন্ট রিড ও পাবলিক ভেরিফিকেশন সার্ভিস।
 * নিরাপত্তা: পাবলিক ভেরিফিকেশন DTO-তে কখনোই ইমেইল, DOB, স্কুল, গার্ডিয়ান PII, সেফগার্ডিং নোট,
 * অ্যাটেনডেন্স স্কোর বা অ্যাডমিন আইডি থাকে না।
 */
import crypto from "node:crypto";
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import type { PublicUserDto } from "@/lib/auth/schemas";
import { UserModel } from "@/lib/auth/userModel";
import { BatchModel } from "@/lib/batches/model";
import { ClassScheduleModel, type ScheduleStatus, type ScheduleType } from "@/lib/schedules/model";
import { AttendanceModel, type AttendanceStatus } from "@/lib/attendance/model";
import {
  calculateStudentProgress,
  type AttendanceLite,
  type ScheduleLite,
} from "@/lib/attendance/progress";
import {
  CERTIFICATE_STATUS_VALUES,
  CertificateModel,
  PROGRAM_TITLE,
  type CertificateStatus,
} from "./model";

export const OBJECT_ID_RE = /^[a-f0-9]{24}$/i;
export const CERTIFICATE_CODE_RE = /^HOPE-\d{4}-[A-F0-9]{12}$/;

/** ক্রিপ্টোগ্রাফিকভাবে নিরাপদ পাবলিক ভেরিফিকেশন কোড তৈরি করে (HOPE-YYYY-XXXXXXXXXXXX) */
export function generateCertificateCode(year = new Date().getUTCFullYear()): string {
  const randomHex = crypto.randomBytes(6).toString("hex").toUpperCase();
  return `HOPE-${year}-${randomHex}`;
}

export function isValidCertificateCode(raw: string): boolean {
  return CERTIFICATE_CODE_RE.test(raw.trim().toUpperCase());
}

// --- Zod ভ্যালিডেশন স্কিমা (.strict() দিয়ে mass-assignment প্রতিরোধ) ---

export const issueCertificateSchema = z
  .object({
    studentUserId: z.string().regex(OBJECT_ID_RE, "Invalid studentUserId"),
    batchId: z.string().regex(OBJECT_ID_RE, "Invalid batchId"),
    finalQuizScore: z.coerce
      .number()
      .min(60, "Final quiz score must be at least 60% to issue certificate")
      .max(100, "Final quiz score cannot exceed 100"),
  })
  .strict();

export const revokeCertificateSchema = z
  .object({
    reason: z
      .string()
      .trim()
      .min(5, "Revocation reason must be at least 5 characters")
      .max(300, "Revocation reason cannot exceed 300 characters"),
  })
  .strict();

export const listCertificatesQuerySchema = z.object({
  batchId: z.string().regex(OBJECT_ID_RE, "Invalid batchId").optional(),
  status: z.enum(CERTIFICATE_STATUS_VALUES).optional(),
  page: z.coerce.number().int().min(1).max(200).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export interface AdminCertificateDto {
  id: string;
  certificateCode: string;
  studentUserId: string;
  batchId: string;
  recipientName: string;
  batchCode: string;
  batchName: string;
  programTitle: string;
  attendancePercentSnapshot: number;
  finalQuizScoreSnapshot: number | null;
  status: CertificateStatus;
  issuedAt: string;
  revokedAt: string | null;
  revokedReason: string | null;
}

export interface StudentCertificateDto {
  id: string;
  certificateCode: string;
  recipientName: string;
  batchCode: string;
  batchName: string;
  programTitle: string;
  status: CertificateStatus;
  issuedAt: string;
  revokedAt: string | null;
}

/**
 * পাবলিক ভেরিফিকেশন DTO (মাইনরদের প্রাইভেসির জন্য সর্বনিম্ন তথ্য)।
 * কোনো email, DOB, স্কুল, ঠিকানা, গার্ডিয়ান তথ্য, সেফগার্ডিং নোট, স্কোর বা internal ID নেই।
 */
export interface PublicCertificateVerificationDto {
  certificateCode: string;
  status: "VALID" | "REVOKED";
  recipientName: string;
  programTitle: string;
  batchCode: string;
  batchName: string;
  issuedAt: string;
  revokedAt: string | null;
  disclaimer: string;
}

export const NON_CLINICAL_DISCLAIMER =
  "This Health Ambassador certificate recognises course completion only. It is not a medical, clinical, or first-aid licence. Participants educate and refer, never diagnose or advise on treatment.";

export function toPublicVerificationDto(doc: {
  certificateCode: string;
  status: CertificateStatus;
  recipientName: string;
  programTitle: string;
  batchCode: string;
  batchName: string;
  issuedAt: Date | string;
  revokedAt?: Date | string | null;
}): PublicCertificateVerificationDto {
  return {
    certificateCode: doc.certificateCode,
    status: doc.status === "ISSUED" ? "VALID" : "REVOKED",
    recipientName: doc.recipientName,
    programTitle: doc.programTitle,
    batchCode: doc.batchCode,
    batchName: doc.batchName,
    issuedAt: new Date(doc.issuedAt).toISOString(),
    revokedAt: doc.status === "REVOKED" && doc.revokedAt
      ? new Date(doc.revokedAt).toISOString()
      : null,
    disclaimer: NON_CLINICAL_DISCLAIMER,
  };
}

/**
 * ট্রানজাকশনের ভেতরে সার্টিফিকেট ইস্যু করে:
 * - শিক্ষার্থী অবশ্যই সক্রিয় STUDENT ও টার্গেট ব্যাচের সদস্য হতে হবে।
 * - ব্লুপ্রিন্ট নিয়ম: Online >= 10, Practical >= 4, Camp >= 1 এবং Final Quiz >= 60%।
 * - একই ব্যাচে সক্রিয় ISSUED সার্টিফিকেট থাকলে 409 CERTIFICATE_ALREADY_ISSUED।
 */
export async function issueCertificate(
  adminUserId: string,
  input: z.infer<typeof issueCertificateSchema>
): Promise<
  | { ok: true; certificate: AdminCertificateDto }
  | {
      ok: false;
      code:
        | "STUDENT_NOT_FOUND"
        | "BATCH_NOT_FOUND"
        | "BATCH_ARCHIVED"
        | "NOT_ELIGIBLE"
        | "CERTIFICATE_ALREADY_ISSUED"
        | "CODE_COLLISION";
      message: string;
    }
> {
  await connectMongo();

  const studentOid = new mongoose.Types.ObjectId(input.studentUserId);
  const batchOid = new mongoose.Types.ObjectId(input.batchId);
  const adminOid = new mongoose.Types.ObjectId(adminUserId);

  const session = await mongoose.startSession();
  try {
    let outcome:
      | { ok: true; certificate: AdminCertificateDto }
      | {
          ok: false;
          code:
            | "STUDENT_NOT_FOUND"
            | "BATCH_NOT_FOUND"
            | "BATCH_ARCHIVED"
            | "NOT_ELIGIBLE"
            | "CERTIFICATE_ALREADY_ISSUED"
            | "CODE_COLLISION";
          message: string;
        }
      | null = null;

    await session.withTransaction(async () => {
      outcome = null;
      const [studentRaw, batchRaw, existingActive] = await Promise.all([
        UserModel.findOne({
          _id: studentOid,
          batchId: batchOid,
          role: "STUDENT",
          isActive: true,
        })
          .select("fullName batchId")
          .session(session)
          .lean(),
        BatchModel.findById(batchOid)
          .select("code name status")
          .session(session)
          .lean(),
        CertificateModel.findOne({
          studentUserId: studentOid,
          batchId: batchOid,
          status: "ISSUED",
        })
          .select("_id")
          .session(session)
          .lean(),
      ]);

      const student = studentRaw as { _id: mongoose.Types.ObjectId; fullName: string } | null;
      const batch = batchRaw as { _id: mongoose.Types.ObjectId; code: string; name: string; status: string } | null;

      if (!student) {
        outcome = {
          ok: false,
          code: "STUDENT_NOT_FOUND",
          message: "Active student not found in the selected batch.",
        };
        return;
      }
      if (!batch) {
        outcome = {
          ok: false,
          code: "BATCH_NOT_FOUND",
          message: "Batch not found.",
        };
        return;
      }
      if (batch.status === "ARCHIVED") {
        outcome = {
          ok: false,
          code: "BATCH_ARCHIVED",
          message: "Certificates cannot be issued for an archived batch.",
        };
        return;
      }
      if (existingActive) {
        outcome = {
          ok: false,
          code: "CERTIFICATE_ALREADY_ISSUED",
          message: "An active certificate has already been issued for this student in this batch.",
        };
        return;
      }

      const [schedulesRaw, marksRaw] = await Promise.all([
        ClassScheduleModel.find({
          batchId: batchOid,
          status: { $ne: "CANCELLED" },
        })
          .select("type classNumber title scheduledAt status")
          .session(session)
          .lean(),
        AttendanceModel.find({
          batchId: batchOid,
          studentUserId: studentOid,
        })
          .select("scheduleId studentUserId status remarks markedAt")
          .session(session)
          .lean(),
      ]);

      const activeSchedules: ScheduleLite[] = (
        schedulesRaw as Array<{
          _id: mongoose.Types.ObjectId;
          type: ScheduleType;
          classNumber: number;
          title: string;
          scheduledAt: Date;
          status: ScheduleStatus;
        }>
      ).map((s) => ({
        id: String(s._id),
        type: s.type,
        classNumber: s.classNumber,
        title: s.title,
        scheduledAt: new Date(s.scheduledAt).toISOString(),
        status: s.status,
      }));

      const marks: AttendanceLite[] = (
        marksRaw as Array<{
          scheduleId: mongoose.Types.ObjectId;
          studentUserId: mongoose.Types.ObjectId;
          status: AttendanceStatus;
          remarks: string | null;
          markedAt: Date;
        }>
      ).map((m) => ({
        scheduleId: String(m.scheduleId),
        studentUserId: String(m.studentUserId),
        status: m.status,
        remarks: m.remarks ?? null,
        markedAt: new Date(m.markedAt).toISOString(),
      }));

      const progress = calculateStudentProgress(activeSchedules, marks);
      if (!progress.attendanceEligible) {
        outcome = {
          ok: false,
          code: "NOT_ELIGIBLE",
          message: `Attendance requirement not met yet (Online ${progress.byType.ONLINE.attended}/10, Practical ${progress.byType.PRACTICAL.attended}/4, Camp ${progress.byType.CAMP.attended}/1).`,
        };
        return;
      }

      const issuedAt = new Date();
      const certificateCode = generateCertificateCode(issuedAt.getUTCFullYear());

      const [created] = await CertificateModel.create(
        [
          {
            certificateCode,
            studentUserId: studentOid,
            batchId: batchOid,
            recipientName: student.fullName,
            batchCode: batch.code,
            batchName: batch.name,
            programTitle: PROGRAM_TITLE,
            attendancePercentSnapshot: progress.overall.attendancePercent,
            finalQuizScoreSnapshot: input.finalQuizScore,
            status: "ISSUED",
            issuedAt,
            issuedByAdminId: adminOid,
            revokedAt: null,
            revokedByAdminId: null,
            revokedReason: null,
          },
        ],
        { session }
      );

      outcome = {
        ok: true,
        certificate: {
          id: String(created._id),
          certificateCode: created.certificateCode,
          studentUserId: String(created.studentUserId),
          batchId: String(created.batchId),
          recipientName: created.recipientName,
          batchCode: created.batchCode,
          batchName: created.batchName,
          programTitle: created.programTitle,
          attendancePercentSnapshot: created.attendancePercentSnapshot,
          finalQuizScoreSnapshot: created.finalQuizScoreSnapshot ?? null,
          status: created.status,
          issuedAt: created.issuedAt.toISOString(),
          revokedAt: null,
          revokedReason: null,
        },
      };
    });

    if (!outcome) {
      throw new Error("Certificate issuance transaction did not produce a result");
    }
    return outcome;
  } catch (err: unknown) {
    const mongoErr = err as { code?: number; keyPattern?: Record<string, unknown> };
    if (mongoErr?.code === 11000) {
      if (mongoErr.keyPattern?.certificateCode) {
        return {
          ok: false,
          code: "CODE_COLLISION",
          message: "Generated certificate code collided with an existing record. Please try again.",
        };
      }
      return {
        ok: false,
        code: "CERTIFICATE_ALREADY_ISSUED",
        message: "An active certificate has already been issued for this student in this batch.",
      };
    }
    throw err;
  } finally {
    await session.endSession();
  }
}

/**
 * সার্টিফিকেট সফট-রিভোক করে (ISSUED -> REVOKED)।
 */
export async function revokeCertificate(
  id: string,
  adminUserId: string,
  input: z.infer<typeof revokeCertificateSchema>
): Promise<
  | { ok: true; certificate: AdminCertificateDto }
  | { ok: false; code: "NOT_FOUND" | "ALREADY_REVOKED"; message: string }
> {
  await connectMongo();

  const certOid = new mongoose.Types.ObjectId(id);
  const adminOid = new mongoose.Types.ObjectId(adminUserId);
  const now = new Date();

  const updated = (await CertificateModel.findOneAndUpdate(
    { _id: certOid, status: "ISSUED" },
    {
      $set: {
        status: "REVOKED",
        revokedAt: now,
        revokedByAdminId: adminOid,
        revokedReason: input.reason.trim(),
      },
    },
    { returnDocument: "after" }
  ).lean()) as {
    _id: mongoose.Types.ObjectId;
    certificateCode: string;
    studentUserId: mongoose.Types.ObjectId;
    batchId: mongoose.Types.ObjectId;
    recipientName: string;
    batchCode: string;
    batchName: string;
    programTitle: string;
    attendancePercentSnapshot: number;
    finalQuizScoreSnapshot?: number | null;
    status: CertificateStatus;
    issuedAt: Date;
    revokedAt?: Date | null;
    revokedReason?: string | null;
  } | null;

  if (!updated) {
    const existing = await CertificateModel.findById(certOid).select("status").lean();
    if (!existing) {
      return { ok: false, code: "NOT_FOUND", message: "Certificate not found." };
    }
    return {
      ok: false,
      code: "ALREADY_REVOKED",
      message: "This certificate has already been revoked.",
    };
  }

  return {
    ok: true,
    certificate: {
      id: String(updated._id),
      certificateCode: updated.certificateCode,
      studentUserId: String(updated.studentUserId),
      batchId: String(updated.batchId),
      recipientName: updated.recipientName,
      batchCode: updated.batchCode,
      batchName: updated.batchName,
      programTitle: updated.programTitle,
      attendancePercentSnapshot: updated.attendancePercentSnapshot,
      finalQuizScoreSnapshot: updated.finalQuizScoreSnapshot ?? null,
      status: updated.status,
      issuedAt: new Date(updated.issuedAt).toISOString(),
      revokedAt: updated.revokedAt ? new Date(updated.revokedAt).toISOString() : null,
      revokedReason: updated.revokedReason ?? null,
    },
  };
}

/** অ্যাডমিন সার্টিফিকেট তালিকা (বাউন্ডেড পেজিনেশন ও নিরাপদ প্রজেকশন) */
export async function listAdminCertificates(
  query: z.infer<typeof listCertificatesQuerySchema>
): Promise<{
  items: AdminCertificateDto[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}> {
  await connectMongo();

  const filter: Record<string, unknown> = {};
  if (query.batchId) filter.batchId = new mongoose.Types.ObjectId(query.batchId);
  if (query.status) filter.status = query.status;

  const skip = (query.page - 1) * query.limit;

  const [rows, total] = await Promise.all([
    CertificateModel.find(filter)
      .select(
        "certificateCode studentUserId batchId recipientName batchCode batchName programTitle attendancePercentSnapshot finalQuizScoreSnapshot status issuedAt revokedAt revokedReason"
      )
      .sort({ issuedAt: -1 })
      .skip(skip)
      .limit(query.limit)
      .lean(),
    CertificateModel.countDocuments(filter),
  ]);

  const items: AdminCertificateDto[] = (
    rows as Array<{
      _id: mongoose.Types.ObjectId;
      certificateCode: string;
      studentUserId: mongoose.Types.ObjectId;
      batchId: mongoose.Types.ObjectId;
      recipientName: string;
      batchCode: string;
      batchName: string;
      programTitle: string;
      attendancePercentSnapshot: number;
      finalQuizScoreSnapshot?: number | null;
      status: CertificateStatus;
      issuedAt: Date;
      revokedAt?: Date | null;
      revokedReason?: string | null;
    }>
  ).map((c) => ({
    id: String(c._id),
    certificateCode: c.certificateCode,
    studentUserId: String(c.studentUserId),
    batchId: String(c.batchId),
    recipientName: c.recipientName,
    batchCode: c.batchCode,
    batchName: c.batchName,
    programTitle: c.programTitle,
    attendancePercentSnapshot: c.attendancePercentSnapshot,
    finalQuizScoreSnapshot: c.finalQuizScoreSnapshot ?? null,
    status: c.status,
    issuedAt: new Date(c.issuedAt).toISOString(),
    revokedAt: c.revokedAt ? new Date(c.revokedAt).toISOString() : null,
    revokedReason: c.revokedReason ?? null,
  }));

  return {
    items,
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / query.limit)),
  };
}

/** কেবল লগইনকৃত স্টুডেন্টের নিজস্ব সার্টিফিকেট তালিকা */
export async function getStudentCertificates(
  user: PublicUserDto
): Promise<StudentCertificateDto[]> {
  if (!OBJECT_ID_RE.test(user.id)) return [];
  await connectMongo();

  const rows = await CertificateModel.find({
    studentUserId: new mongoose.Types.ObjectId(user.id),
  })
    .select("certificateCode recipientName batchCode batchName programTitle status issuedAt revokedAt")
    .sort({ issuedAt: -1 })
    .lean();

  return (
    rows as Array<{
      _id: mongoose.Types.ObjectId;
      certificateCode: string;
      recipientName: string;
      batchCode: string;
      batchName: string;
      programTitle: string;
      status: CertificateStatus;
      issuedAt: Date;
      revokedAt?: Date | null;
    }>
  ).map((c) => ({
    id: String(c._id),
    certificateCode: c.certificateCode,
    recipientName: c.recipientName,
    batchCode: c.batchCode,
    batchName: c.batchName,
    programTitle: c.programTitle,
    status: c.status,
    issuedAt: new Date(c.issuedAt).toISOString(),
    revokedAt: c.revokedAt ? new Date(c.revokedAt).toISOString() : null,
  }));
}

/** পাবলিক ভেরিফিকেশন লুকআপ (সর্বনিম্ন নন-PII তথ্য রিটার্ন করে) */
export async function verifyCertificateByCode(
  rawCode: string
): Promise<PublicCertificateVerificationDto | null> {
  const normalized = rawCode.trim().toUpperCase();
  if (!isValidCertificateCode(normalized)) {
    return null;
  }

  await connectMongo();

  const found = (await CertificateModel.findOne({ certificateCode: normalized })
    .select("certificateCode status recipientName programTitle batchCode batchName issuedAt revokedAt")
    .lean()) as {
    certificateCode: string;
    status: CertificateStatus;
    recipientName: string;
    programTitle: string;
    batchCode: string;
    batchName: string;
    issuedAt: Date;
    revokedAt?: Date | null;
  } | null;

  return found ? toPublicVerificationDto(found) : null;
}
