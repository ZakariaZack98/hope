/**
 * ফাইল: lib/batches/service.ts
 * বিবরণ: ব্যাচ CRUD, ১৫ জন শিক্ষার্থীর অ্যাটমিক সিট ক্যাপ, স্টুডেন্ট অ্যাসাইন/আন-অ্যাসাইন ও রোস্টার সার্ভিস।
 */
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { UserModel } from "@/lib/auth/userModel";
import { BatchModel, BATCH_STATUS_VALUES, type BatchStatus } from "@/lib/batches/model";

const OBJECT_ID_HEX_RE = /^[a-f0-9]{24}$/i;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** YYYY-MM-DD ফরম্যাটটি বাস্তব ক্যালেন্ডার তারিখ কি না তা Date.UTC রাউন্ড-ট্রিপ দিয়ে যাচাই করে */
function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

/** নিরাপদভাবে ২৪-অক্ষরের হেক্স স্ট্রিংকে ObjectId-তে রূপান্তর করে */
export function toObjectId(id: string): mongoose.Types.ObjectId | null {
  if (!OBJECT_ID_HEX_RE.test(id)) return null;
  return new mongoose.Types.ObjectId(id);
}

// --- Zod ভ্যালিডেশন স্কিমা ---

export const listBatchesQuerySchema = z.object({
  status: z.enum(BATCH_STATUS_VALUES).optional(),
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const createBatchSchema = z
  .object({
    code: z
      .string()
      .trim()
      .toUpperCase()
      .min(3, "Batch code must be at least 3 characters")
      .max(32, "Batch code is too long")
      .regex(/^[A-Z0-9-]+$/, "Use only letters, numbers, and hyphens"),
    name: z.string().trim().min(3).max(120),
    maxCapacity: z.coerce.number().int().min(1).max(15).default(15),
    startDate: z.string().trim().refine(isValidIsoDate, "Use a valid YYYY-MM-DD date"),
    endDate: z.string().trim().refine(isValidIsoDate, "Use a valid YYYY-MM-DD date"),
    status: z.enum(["UPCOMING", "ACTIVE"]).default("UPCOMING"),
  })
  .strict()
  .refine((d) => d.endDate >= d.startDate, {
    message: "End date cannot be earlier than start date",
    path: ["endDate"],
  });

export const updateBatchSchema = z
  .object({
    name: z.string().trim().min(3).max(120).optional(),
    maxCapacity: z.coerce.number().int().min(1).max(15).optional(),
    startDate: z.string().trim().refine(isValidIsoDate, "Use a valid YYYY-MM-DD date").optional(),
    endDate: z.string().trim().refine(isValidIsoDate, "Use a valid YYYY-MM-DD date").optional(),
    status: z.enum(BATCH_STATUS_VALUES).optional(),
  })
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Provide at least one field to update",
  });

export const assignStudentSchema = z
  .object({
    studentUserId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid student ID"),
  })
  .strict();

export const listStudentsQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  unassignedOnly: z.enum(["true", "false"]).optional(),
  includeInactive: z.enum(["true", "false"]).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

// --- DTO ইন্টারফেস (স্ট্রিক্ট প্রজেকশন: কোনো passwordHash বা গার্ডিয়ান/সেফগার্ডিং PII নেই) ---

export interface BatchDto {
  id: string;
  code: string;
  name: string;
  maxCapacity: number;
  studentCount: number;
  startDate: string;
  endDate: string;
  status: BatchStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StudentSummaryDto {
  id: string;
  fullName: string;
  email: string;
  batchId: string | null;
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt: string | null;
}

export interface BatchDetailDto extends BatchDto {
  students: StudentSummaryDto[];
}

// স্ট্রিক্ট Mongoose প্রজেকশন কনস্ট্যান্ট
const BATCH_PROJECTION = {
  code: 1,
  name: 1,
  maxCapacity: 1,
  studentCount: 1,
  startDate: 1,
  endDate: 1,
  status: 1,
  createdAt: 1,
  updatedAt: 1,
} as const;

const STUDENT_SUMMARY_PROJECTION = {
  fullName: 1,
  email: 1,
  batchId: 1,
  isActive: 1,
  mustChangePassword: 1,
  lastLoginAt: 1,
} as const;

type LeanBatch = {
  _id: mongoose.Types.ObjectId;
  code: string;
  name: string;
  maxCapacity: number;
  studentCount: number;
  startDate: string;
  endDate: string;
  status: BatchStatus;
  createdAt: Date;
  updatedAt: Date;
};

type LeanStudent = {
  _id: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  batchId?: mongoose.Types.ObjectId | null;
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt?: Date | null;
};

function toBatchDto(doc: LeanBatch): BatchDto {
  return {
    id: doc._id.toString(),
    code: doc.code,
    name: doc.name,
    maxCapacity: doc.maxCapacity,
    studentCount: doc.studentCount,
    startDate: doc.startDate,
    endDate: doc.endDate,
    status: doc.status,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

/** অনুমোদিত ফিল্ডগুলোর বাইরে কোনো অতিরিক্ত প্রপার্টি রিটার্ন না করার নিশ্চয়তা দেয় */
export function toStudentSummaryDto(doc: LeanStudent): StudentSummaryDto {
  return {
    id: doc._id.toString(),
    fullName: doc.fullName,
    email: doc.email,
    batchId: doc.batchId ? doc.batchId.toString() : null,
    isActive: Boolean(doc.isActive),
    mustChangePassword: Boolean(doc.mustChangePassword),
    lastLoginAt: doc.lastLoginAt ? new Date(doc.lastLoginAt).toISOString() : null,
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** ব্যাচের তালিকা পেজিনেশন ও স্ট্যাটাস ফিল্টারসহ আনে */
export async function listBatches(input: z.infer<typeof listBatchesQuerySchema>) {
  await connectMongo();
  const filter: Record<string, unknown> = {};
  if (input.status) filter.status = input.status;

  const skip = (input.page - 1) * input.limit;
  const [rows, total] = await Promise.all([
    BatchModel.find(filter, BATCH_PROJECTION)
      .sort({ startDate: -1, createdAt: -1 })
      .skip(skip)
      .limit(input.limit)
      .lean<LeanBatch[]>(),
    BatchModel.countDocuments(filter),
  ]);

  return {
    items: rows.map(toBatchDto),
    page: input.page,
    limit: input.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / input.limit)),
  };
}

/** নতুন ব্যাচ তৈরি করে (ইউনিক কোড ও সর্বোচ্চ ১৫ ক্যাপাসিটি এনফোর্স করে) */
export async function createBatch(
  input: z.infer<typeof createBatchSchema>
): Promise<
  | { ok: true; batch: BatchDto }
  | { ok: false; code: "DUPLICATE_CODE"; message: string }
> {
  await connectMongo();
  try {
    const created = await BatchModel.create({
      code: input.code,
      name: input.name,
      maxCapacity: input.maxCapacity,
      studentCount: 0,
      startDate: input.startDate,
      endDate: input.endDate,
      status: input.status,
    });

    return { ok: true, batch: toBatchDto(created.toObject() as LeanBatch) };
  } catch (err: unknown) {
    const mongoErr = err as { code?: number };
    if (mongoErr?.code === 11000) {
      return {
        ok: false,
        code: "DUPLICATE_CODE",
        message: "A batch with this code already exists.",
      };
    }
    throw err;
  }
}

/** নির্দিষ্ট ব্যাচের বিবরণ এবং তাতে থাকা শিক্ষার্থীদের মিনিমাল রোস্টার আনে */
export async function getBatchDetail(id: string): Promise<BatchDetailDto | null> {
  const objectId = toObjectId(id);
  if (!objectId) return null;

  await connectMongo();
  const [batch, students] = await Promise.all([
    BatchModel.findById(objectId, BATCH_PROJECTION).lean<LeanBatch | null>(),
    UserModel.find(
      { role: "STUDENT", batchId: objectId, isActive: true },
      STUDENT_SUMMARY_PROJECTION
    )
      .sort({ fullName: 1 })
      .lean<LeanStudent[]>(),
  ]);

  if (!batch) return null;
  return {
    ...toBatchDto(batch),
    students: students.map(toStudentSummaryDto),
  };
}

/**
 * ব্যাচের তথ্য/স্ট্যাটাস আপডেট করে।
 * বর্তমান studentCount-এর নিচে maxCapacity কমানো অ্যাটমিকভাবে ব্লক করা হয়।
 */
export async function updateBatch(
  id: string,
  input: z.infer<typeof updateBatchSchema>
): Promise<
  | { ok: true; batch: BatchDto }
  | {
      ok: false;
      code: "INVALID_ID" | "NOT_FOUND" | "INVALID_DATES" | "CAPACITY_BELOW_ENROLLED";
      message: string;
    }
> {
  const objectId = toObjectId(id);
  if (!objectId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid batch ID." };
  }

  await connectMongo();
  const existing = await BatchModel.findById(objectId, BATCH_PROJECTION).lean<LeanBatch | null>();
  if (!existing) {
    return { ok: false, code: "NOT_FOUND", message: "Batch not found." };
  }

  const nextStart = input.startDate ?? existing.startDate;
  const nextEnd = input.endDate ?? existing.endDate;
  if (nextEnd < nextStart) {
    return {
      ok: false,
      code: "INVALID_DATES",
      message: "End date cannot be earlier than start date.",
    };
  }

  const filter: Record<string, unknown> = { _id: objectId };
  if (input.maxCapacity !== undefined) {
    // রেস কন্ডিশন এড়াতে অ্যাটমিকভাবে নিশ্চিত করা যে নতুন ক্যাপাসিটি বর্তমান শিক্ষার্থীর চেয়ে কম নয়
    filter.$expr = { $lte: ["$studentCount", input.maxCapacity] };
  }

  const updated = await BatchModel.findOneAndUpdate(
    filter,
    { $set: input },
    { returnDocument: "after", projection: BATCH_PROJECTION }
  ).lean<LeanBatch | null>();

  if (!updated) {
    return {
      ok: false,
      code: "CAPACITY_BELOW_ENROLLED",
      message: "Cannot reduce max capacity below the current number of assigned students.",
    };
  }

  return { ok: true, batch: toBatchDto(updated) };
}

/** ব্যাচ অ্যাসাইনমেন্ট পিকারের জন্য সক্রিয় শিক্ষার্থীদের মিনিমাল লিস্ট আনে (কোনো PII/সেফগার্ডিং নোট নেই) */
export async function listStudentsPicker(
  input: z.infer<typeof listStudentsQuerySchema>
): Promise<StudentSummaryDto[]> {
  await connectMongo();
  const filter: Record<string, unknown> = { role: "STUDENT" };
  if (input.includeInactive !== "true") {
    filter.isActive = true;
  }
  if (input.unassignedOnly === "true") {
    filter.batchId = null;
  }
  if (input.search) {
    const escaped = escapeRegex(input.search);
    filter.$or = [
      { fullName: { $regex: escaped, $options: "i" } },
      { email: { $regex: escaped, $options: "i" } },
    ];
  }

  const rows = await UserModel.find(filter, STUDENT_SUMMARY_PROJECTION)
    .sort({ fullName: 1 })
    .limit(input.limit)
    .lean<LeanStudent[]>();

  return rows.map(toStudentSummaryDto);
}

/**
 * অ্যাটমিকভাবে একজন শিক্ষার্থীকে ব্যাচে অ্যাসাইন করে (সর্বোচ্চ ১৫ জন ক্যাপ এনফোর্সড)।
 * MongoDB ট্রানজ্যাকশন (replica set) ব্যবহার করে ৩টি ধাপ একসাথে সম্পন্ন বা রোলব্যাক হয়।
 */
export async function assignStudentToBatch(
  batchId: string,
  studentUserId: string
): Promise<
  | { ok: true; batch: BatchDto; student: StudentSummaryDto; alreadyAssigned: boolean }
  | {
      ok: false;
      code:
        | "INVALID_ID"
        | "BATCH_NOT_FOUND"
        | "BATCH_CLOSED"
        | "BATCH_FULL"
        | "STUDENT_NOT_FOUND"
        | "CONFLICT";
      message: string;
    }
> {
  const targetBatchId = toObjectId(batchId);
  const studentObjId = toObjectId(studentUserId);
  if (!targetBatchId || !studentObjId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid batch or student ID." };
  }

  await connectMongo();

  type AssignOutcome =
    | { ok: true; batch: BatchDto; student: StudentSummaryDto; alreadyAssigned: boolean }
    | {
        ok: false;
        code:
          | "BATCH_NOT_FOUND"
          | "BATCH_CLOSED"
          | "BATCH_FULL"
          | "STUDENT_NOT_FOUND"
          | "CONFLICT";
        message: string;
      };

  const session = await mongoose.startSession();
  try {
    let outcome: AssignOutcome = {
      ok: false,
      code: "CONFLICT",
      message: "Student assignment changed concurrently. Please refresh and try again.",
    };

    await session.withTransaction(async () => {
      const student = await UserModel.findOne(
        { _id: studentObjId, role: "STUDENT", isActive: true },
        STUDENT_SUMMARY_PROJECTION,
        { session }
      ).lean<LeanStudent | null>();

      if (!student) {
        outcome = {
          ok: false,
          code: "STUDENT_NOT_FOUND",
          message: "Active student account not found.",
        };
        return;
      }

      const previousBatchId = student.batchId ?? null;
      if (previousBatchId && previousBatchId.equals(targetBatchId)) {
        const currentBatch = await BatchModel.findById(
          targetBatchId,
          BATCH_PROJECTION,
          { session }
        ).lean<LeanBatch | null>();
        if (!currentBatch) {
          outcome = { ok: false, code: "BATCH_NOT_FOUND", message: "Batch not found." };
          return;
        }
        outcome = {
          ok: true,
          batch: toBatchDto(currentBatch),
          student: toStudentSummaryDto(student),
          alreadyAssigned: true,
        };
        return;
      }

      // ধাপ ১: টার্গেট ব্যাচে অ্যাটমিকভাবে ১টি সিট রিজার্ভ করা ($expr < maxCapacity)
      const reservedBatch = await BatchModel.findOneAndUpdate(
        {
          _id: targetBatchId,
          status: { $in: ["UPCOMING", "ACTIVE"] },
          $expr: { $lt: ["$studentCount", "$maxCapacity"] },
        },
        { $inc: { studentCount: 1 } },
        { returnDocument: "after", projection: BATCH_PROJECTION, session }
      ).lean<LeanBatch | null>();

      if (!reservedBatch) {
        const existingBatch = await BatchModel.findById(
          targetBatchId,
          { status: 1, studentCount: 1, maxCapacity: 1 },
          { session }
        ).lean<{ status: BatchStatus; studentCount: number; maxCapacity: number } | null>();

        if (!existingBatch) {
          outcome = { ok: false, code: "BATCH_NOT_FOUND", message: "Batch not found." };
          return;
        }
        if (existingBatch.status === "COMPLETED" || existingBatch.status === "ARCHIVED") {
          outcome = {
            ok: false,
            code: "BATCH_CLOSED",
            message: "Cannot assign students to a completed or archived batch.",
          };
          return;
        }
        outcome = {
          ok: false,
          code: "BATCH_FULL",
          message: "This batch has reached its maximum capacity.",
        };
        return;
      }

      // ধাপ ২: শর্তসাপেক্ষে users.batchId আপডেট করা (ব্যর্থ হলে ট্রানজ্যাকশন নিজেই রোলব্যাক করবে)
      const updatedStudent = await UserModel.findOneAndUpdate(
        {
          _id: studentObjId,
          role: "STUDENT",
          isActive: true,
          batchId: previousBatchId,
        },
        { $set: { batchId: targetBatchId } },
        { returnDocument: "after", projection: STUDENT_SUMMARY_PROJECTION, session }
      ).lean<LeanStudent | null>();

      if (!updatedStudent) {
        // ব্যর্থ হলে স্পষ্টভাবে এরর ছুড়ে ট্রানজ্যাকশন abort/rollback নিশ্চিত করা
        throw Object.assign(new Error("ASSIGN_CONFLICT"), { code: "ASSIGN_CONFLICT" });
      }

      // ধাপ ৩: আগের ব্যাচ থেকে সরিয়ে আনলে পুরোনো ব্যাচের সিট কাউন্ট কমানো
      if (previousBatchId) {
        await BatchModel.updateOne(
          { _id: previousBatchId, studentCount: { $gt: 0 } },
          { $inc: { studentCount: -1 } },
          { session }
        );
      }

      outcome = {
        ok: true,
        batch: toBatchDto(reservedBatch),
        student: toStudentSummaryDto(updatedStudent),
        alreadyAssigned: false,
      };
    });

    return outcome;
  } catch (err: unknown) {
    if ((err as { code?: string })?.code === "ASSIGN_CONFLICT") {
      return {
        ok: false,
        code: "CONFLICT",
        message: "Student assignment changed concurrently. Please refresh and try again.",
      };
    }
    throw err;
  } finally {
    await session.endSession();
  }
}

/** অ্যাটমিকভাবে একজন শিক্ষার্থীকে নির্দিষ্ট ব্যাচ থেকে সরিয়ে দেয় */
export async function unassignStudentFromBatch(
  batchId: string,
  studentUserId: string
): Promise<
  | { ok: true; studentId: string; batchId: string }
  | { ok: false; code: "INVALID_ID" | "NOT_IN_BATCH"; message: string }
> {
  const targetBatchId = toObjectId(batchId);
  const studentObjId = toObjectId(studentUserId);
  if (!targetBatchId || !studentObjId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid batch or student ID." };
  }

  await connectMongo();

  const session = await mongoose.startSession();
  try {
    let found = false;
    await session.withTransaction(async () => {
      found = false;
      const updated = await UserModel.findOneAndUpdate(
        { _id: studentObjId, role: "STUDENT", batchId: targetBatchId },
        { $set: { batchId: null } },
        { returnDocument: "after", projection: { _id: 1 }, session }
      ).lean<{ _id: mongoose.Types.ObjectId } | null>();

      if (!updated) return;

      found = true;
      await BatchModel.updateOne(
        { _id: targetBatchId, studentCount: { $gt: 0 } },
        { $inc: { studentCount: -1 } },
        { session }
      );
    });

    if (!found) {
      return {
        ok: false,
        code: "NOT_IN_BATCH",
        message: "Student is not currently assigned to this batch.",
      };
    }

    return {
      ok: true,
      studentId: studentObjId.toString(),
      batchId: targetBatchId.toString(),
    };
  } finally {
    await session.endSession();
  }
}

/**
 * উইথড্র বা soft-deactivate এর সময় স্টুডেন্টের batchId ক্লিয়ার করে
 * সংশ্লিষ্ট ব্যাচের studentCount ট্রানজ্যাকশনের মাধ্যমে অ্যাটমিকভাবে ডিক্রিমেন্ট করে।
 */
export async function releaseStudentBatchSeat(
  studentUserId: mongoose.Types.ObjectId
): Promise<{ releasedBatchId: string | null }> {
  await connectMongo();

  const session = await mongoose.startSession();
  try {
    let releasedBatchId: string | null = null;
    await session.withTransaction(async () => {
      releasedBatchId = null;
      const previous = await UserModel.findOneAndUpdate(
        {
          _id: studentUserId,
          role: "STUDENT",
          batchId: { $type: "objectId" },
        },
        { $set: { batchId: null } },
        { returnDocument: "before", projection: { batchId: 1 }, session }
      ).lean<{ batchId?: mongoose.Types.ObjectId | null } | null>();

      if (!previous?.batchId) return;

      await BatchModel.updateOne(
        { _id: previous.batchId, studentCount: { $gt: 0 } },
        { $inc: { studentCount: -1 } },
        { session }
      );
      releasedBatchId = previous.batchId.toString();
    });

    return { releasedBatchId };
  } finally {
    await session.endSession();
  }
}
