/**
 * ফাইল: lib/notices/service.ts
 * বিবরণ: নোটিশ CRUD, scope-batchId সামঞ্জস্য এবং soft-archive (isArchived: true) সার্ভিস।
 * নিরাপত্তা: body প্লেইন টেক্সট হিসেবে সংরক্ষিত এবং UI-তে dangerouslySetInnerHTML ছাড়া রেন্ডার করতে হবে।
 */
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { BatchModel } from "@/lib/batches/model";
import { toObjectId } from "@/lib/batches/service";
import {
  NoticeModel,
  NOTICE_PRIORITY_VALUES,
  NOTICE_SCOPE_VALUES,
  type NoticePriority,
  type NoticeScope,
} from "@/lib/notices/model";

const OBJECT_ID_HEX_RE = /^[a-f0-9]{24}$/i;

// --- Zod ভ্যালিডেশন স্কিমা ---

export const listNoticesQuerySchema = z.object({
  scope: z.enum(NOTICE_SCOPE_VALUES).optional(),
  batchId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid batch ID").optional(),
  isPublished: z.enum(["true", "false"]).optional(),
  includeArchived: z.enum(["true", "false"]).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

export const createNoticeSchema = z
  .object({
    title: z.string().trim().min(3).max(160),
    body: z.string().trim().min(5).max(4000),
    scope: z.enum(NOTICE_SCOPE_VALUES),
    batchId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid batch ID").nullable().optional(),
    priority: z.enum(NOTICE_PRIORITY_VALUES).default("NORMAL"),
    isPublished: z.boolean().default(false),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.scope === "BATCH" && !data.batchId) {
      ctx.addIssue({
        code: "custom",
        path: ["batchId"],
        message: "Select a batch when notice scope is BATCH.",
      });
    }
  });

export const updateNoticeSchema = z
  .object({
    title: z.string().trim().min(3).max(160).optional(),
    body: z.string().trim().min(5).max(4000).optional(),
    scope: z.enum(NOTICE_SCOPE_VALUES).optional(),
    batchId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid batch ID").nullable().optional(),
    priority: z.enum(NOTICE_PRIORITY_VALUES).optional(),
    isPublished: z.boolean().optional(),
    isArchived: z.boolean().optional(),
  })
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Provide at least one field to update",
  });

// --- DTO ---

export interface NoticeDto {
  id: string;
  title: string;
  body: string;
  scope: NoticeScope;
  batchId: string | null;
  priority: NoticePriority;
  isPublished: boolean;
  publishedAt: string | null;
  isArchived: boolean;
  createdByAdminId: string;
  createdAt: string;
  updatedAt: string;
}

const NOTICE_PROJECTION = {
  title: 1,
  body: 1,
  scope: 1,
  batchId: 1,
  priority: 1,
  isPublished: 1,
  publishedAt: 1,
  isArchived: 1,
  createdByAdminId: 1,
  createdAt: 1,
  updatedAt: 1,
} as const;

type LeanNotice = {
  _id: mongoose.Types.ObjectId;
  title: string;
  body: string;
  scope: NoticeScope;
  batchId?: mongoose.Types.ObjectId | null;
  priority: NoticePriority;
  isPublished: boolean;
  publishedAt?: Date | null;
  isArchived: boolean;
  createdByAdminId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

function toNoticeDto(doc: LeanNotice): NoticeDto {
  return {
    id: doc._id.toString(),
    title: doc.title,
    body: doc.body,
    scope: doc.scope,
    batchId: doc.batchId ? doc.batchId.toString() : null,
    priority: doc.priority,
    isPublished: Boolean(doc.isPublished),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    isArchived: Boolean(doc.isArchived),
    createdByAdminId: doc.createdByAdminId.toString(),
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

/** নোটিশের তালিকা ফিল্টারসহ আনে (ডিফল্টভাবে আর্কাইভড বাদ দিয়ে) */
export async function listNotices(
  input: z.infer<typeof listNoticesQuerySchema>
): Promise<NoticeDto[]> {
  await connectMongo();
  const filter: Record<string, unknown> = {};
  if (input.includeArchived !== "true") {
    filter.isArchived = false;
  }
  if (input.scope) filter.scope = input.scope;
  if (input.batchId) {
    const batchObjId = toObjectId(input.batchId);
    if (batchObjId) filter.batchId = batchObjId;
  }
  if (input.isPublished === "true") filter.isPublished = true;
  if (input.isPublished === "false") filter.isPublished = false;

  const rows = await NoticeModel.find(filter, NOTICE_PROJECTION)
    .sort({ createdAt: -1 })
    .limit(input.limit)
    .lean<LeanNotice[]>();

  return rows.map(toNoticeDto);
}

/** নতুন নোটিশ তৈরি করে (ALL_STUDENTS হলে batchId সবসময় null রাখা হয়) */
export async function createNotice(
  adminUserId: string,
  input: z.infer<typeof createNoticeSchema>
): Promise<
  | { ok: true; notice: NoticeDto }
  | { ok: false; code: "BATCH_NOT_FOUND" | "INVALID_ADMIN"; message: string }
> {
  const adminObjId = toObjectId(adminUserId);
  if (!adminObjId) {
    return { ok: false, code: "INVALID_ADMIN", message: "Invalid admin identity." };
  }

  await connectMongo();
  let resolvedBatchId: mongoose.Types.ObjectId | null = null;
  if (input.scope === "BATCH") {
    resolvedBatchId = input.batchId ? toObjectId(input.batchId) : null;
    if (!resolvedBatchId || !(await BatchModel.exists({ _id: resolvedBatchId, status: { $ne: "ARCHIVED" } }))) {
      return { ok: false, code: "BATCH_NOT_FOUND", message: "Active batch not found." };
    }
  }

  const created = await NoticeModel.create({
    title: input.title,
    body: input.body,
    scope: input.scope,
    batchId: resolvedBatchId,
    priority: input.priority,
    isPublished: input.isPublished,
    publishedAt: input.isPublished ? new Date() : null,
    isArchived: false,
    createdByAdminId: adminObjId,
  });

  return { ok: true, notice: toNoticeDto(created.toObject() as LeanNotice) };
}

/** নোটিশ আপডেট, পাবলিশ/আনপাবলিশ বা soft-archive করে (কোনো হার্ড-ডিলিট নেই) */
export async function updateNotice(
  id: string,
  input: z.infer<typeof updateNoticeSchema>
): Promise<
  | { ok: true; notice: NoticeDto }
  | {
      ok: false;
      code: "INVALID_ID" | "NOT_FOUND" | "BATCH_REQUIRED" | "BATCH_NOT_FOUND" | "NOTICE_ARCHIVED";
      message: string;
    }
> {
  const objectId = toObjectId(id);
  if (!objectId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid notice ID." };
  }

  await connectMongo();
  const existing = await NoticeModel.findById(
    objectId,
    NOTICE_PROJECTION
  ).lean<LeanNotice | null>();

  if (!existing) {
    return { ok: false, code: "NOT_FOUND", message: "Notice not found." };
  }

  const nextScope = input.scope ?? existing.scope;
  let nextBatchId: mongoose.Types.ObjectId | null =
    input.batchId !== undefined
      ? input.batchId
        ? toObjectId(input.batchId)
        : null
      : existing.batchId ?? null;

  if (nextScope === "ALL_STUDENTS") {
    nextBatchId = null;
  } else {
    if (!nextBatchId) {
      return {
        ok: false,
        code: "BATCH_REQUIRED",
        message: "Batch is required when notice scope is BATCH.",
      };
    }
    const scopeChangedToBatch = existing.scope !== "BATCH" && nextScope === "BATCH";
    const batchChanged = !existing.batchId || !existing.batchId.equals(nextBatchId);
    // নতুন ব্যাচ সংযুক্ত বা পাবলিশ করার সময়ই কেবল non-ARCHIVED ব্যাচ বাধ্যতামূলক;
    // আর্কাইভড ব্যাচের পুরোনো নোটিশ আনপাবলিশ/আর্কাইভ সবসময় অনুমোদিত
    if (scopeChangedToBatch || batchChanged || input.isPublished === true) {
      if (!(await BatchModel.exists({ _id: nextBatchId, status: { $ne: "ARCHIVED" } }))) {
        return {
          ok: false,
          code: "BATCH_NOT_FOUND",
          message: "Active batch not found.",
        };
      }
    }
  }

  const nextIsArchived = input.isArchived ?? existing.isArchived;
  // আর্কাইভড নোটিশ সরাসরি পাবলিশ করা ব্লক করা হয়
  if (input.isPublished === true && nextIsArchived) {
    return {
      ok: false,
      code: "NOTICE_ARCHIVED",
      message: "Restore an archived notice before publishing it.",
    };
  }

  const patch: Record<string, unknown> = {
    scope: nextScope,
    batchId: nextBatchId,
  };
  if (input.title !== undefined) patch.title = input.title;
  if (input.body !== undefined) patch.body = input.body;
  if (input.priority !== undefined) patch.priority = input.priority;
  if (input.isArchived !== undefined) {
    patch.isArchived = input.isArchived;
    // আর্কাইভ করলে নিরাপত্তা ও স্পষ্টতার জন্য অটো-আনপাবলিশ করা হয়
    if (input.isArchived) {
      patch.isPublished = false;
    }
  }
  if (input.isPublished !== undefined && patch.isArchived !== true) {
    patch.isPublished = input.isPublished;
    if (input.isPublished && !existing.publishedAt) {
      patch.publishedAt = new Date();
    }
  }

  const updated = await NoticeModel.findByIdAndUpdate(
    objectId,
    { $set: patch },
    { returnDocument: "after", projection: NOTICE_PROJECTION }
  ).lean<LeanNotice | null>();

  if (!updated) {
    return { ok: false, code: "NOT_FOUND", message: "Notice not found." };
  }
  return { ok: true, notice: toNoticeDto(updated) };
}
