/**
 * ফাইল: lib/schedules/service.ts
 * বিবরণ: ক্লাস শিডিউল CRUD, Zoom/Meet URL allowlist যাচাই এবং পাসকোড-নিরাপদ ব্যবস্থাপনা।
 * সিকিউরিটি: কখনোই meetingPasscode বা meetingUrl লগ করা যাবে না।
 */
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { BatchModel } from "@/lib/batches/model";
import { toObjectId } from "@/lib/batches/service";
import {
  ClassScheduleModel,
  MEETING_PLATFORM_VALUES,
  SCHEDULE_STATUS_VALUES,
  SCHEDULE_TYPE_VALUES,
  type MeetingPlatform,
  type ScheduleStatus,
  type ScheduleType,
} from "@/lib/schedules/model";

const OBJECT_ID_HEX_RE = /^[a-f0-9]{24}$/i;

/**
 * অনলাইন মিটিং URL কেবল https: (ডিফল্ট পোর্ট ছাড়া অন্য পোর্ট নিষিদ্ধ) এবং
 * allowlisted হোস্টে (zoom.us / *.zoom.us / meet.google.com) সীমাবদ্ধ রাখে।
 */
export function isAllowedMeetingUrl(rawUrl: string, platform: MeetingPlatform): boolean {
  if (platform === "IN_PERSON") return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:") return false;
    if (parsed.port !== "") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (platform === "ZOOM") {
      return host === "zoom.us" || host.endsWith(".zoom.us");
    }
    if (platform === "GOOGLE_MEET") {
      return host === "meet.google.com";
    }
    return false;
  } catch {
    return false;
  }
}

/** যাচাইকৃত মিটিং URL-কে ক্যানোনিক্যাল ফরম্যাটে রূপান্তর করে */
function canonicalizeMeetingUrl(rawUrl: string): string {
  return new URL(rawUrl.trim()).href;
}

// --- Zod ভ্যালিডেশন স্কিমা ---

export const listSchedulesQuerySchema = z.object({
  batchId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid batch ID").optional(),
  type: z.enum(SCHEDULE_TYPE_VALUES).optional(),
  status: z.enum(SCHEDULE_STATUS_VALUES).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

export const createScheduleSchema = z
  .object({
    batchId: z.string().trim().regex(OBJECT_ID_HEX_RE, "Invalid batch ID"),
    classNumber: z.coerce.number().int().min(1).max(50),
    type: z.enum(SCHEDULE_TYPE_VALUES),
    title: z.string().trim().min(3).max(160),
    scheduledAt: z.string().datetime({ offset: true, message: "Use valid ISO datetime" }),
    durationMinutes: z.coerce.number().int().min(10).max(720).default(45),
    meetingPlatform: z.enum(MEETING_PLATFORM_VALUES),
    meetingUrl: z.string().trim().max(500).nullable().optional(),
    meetingPasscode: z.string().trim().max(64).nullable().optional(),
    venue: z.string().trim().max(240).nullable().optional(),
    instructorName: z.string().trim().min(2).max(120),
    status: z.enum(["SCHEDULED", "COMPLETED"]).default("SCHEDULED"),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.type === "ONLINE") {
      if (data.classNumber > 12) {
        ctx.addIssue({
          code: "custom",
          path: ["classNumber"],
          message: "Online class number must be between 1 and 12.",
        });
      }
      if (data.meetingPlatform === "IN_PERSON") {
        ctx.addIssue({
          code: "custom",
          path: ["meetingPlatform"],
          message: "Online classes must use ZOOM or GOOGLE_MEET.",
        });
      }
      if (!data.meetingUrl || !isAllowedMeetingUrl(data.meetingUrl, data.meetingPlatform)) {
        ctx.addIssue({
          code: "custom",
          path: ["meetingUrl"],
          message:
            data.meetingPlatform === "ZOOM"
              ? "Meeting URL must be an https:// zoom.us link."
              : "Meeting URL must be an https://meet.google.com link.",
        });
      }
    } else {
      if (data.type === "PRACTICAL" && data.classNumber > 4) {
        ctx.addIssue({
          code: "custom",
          path: ["classNumber"],
          message: "Practical number must be between 1 and 4.",
        });
      }
      if (data.meetingPlatform !== "IN_PERSON") {
        ctx.addIssue({
          code: "custom",
          path: ["meetingPlatform"],
          message: "Practical and camp sessions must be IN_PERSON.",
        });
      }
      if (!data.venue || data.venue.trim().length < 3) {
        ctx.addIssue({
          code: "custom",
          path: ["venue"],
          message: "Venue is required for practical and medical camp sessions.",
        });
      }
    }
  });

export const updateScheduleSchema = z
  .object({
    classNumber: z.coerce.number().int().min(1).max(50).optional(),
    title: z.string().trim().min(3).max(160).optional(),
    scheduledAt: z.string().datetime({ offset: true, message: "Use valid ISO datetime" }).optional(),
    durationMinutes: z.coerce.number().int().min(10).max(720).optional(),
    meetingPlatform: z.enum(MEETING_PLATFORM_VALUES).optional(),
    meetingUrl: z.string().trim().max(500).nullable().optional(),
    meetingPasscode: z.string().trim().max(64).nullable().optional(),
    venue: z.string().trim().max(240).nullable().optional(),
    instructorName: z.string().trim().min(2).max(120).optional(),
    status: z.enum(SCHEDULE_STATUS_VALUES).optional(),
  })
  .strict()
  .refine((d) => Object.keys(d).length > 0, {
    message: "Provide at least one field to update",
  });

// --- DTO ---

export interface ScheduleDto {
  id: string;
  batchId: string;
  classNumber: number;
  type: ScheduleType;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
  meetingPlatform: MeetingPlatform;
  meetingUrl: string | null;
  meetingPasscode: string | null;
  venue: string | null;
  instructorName: string;
  status: ScheduleStatus;
  createdAt: string;
  updatedAt: string;
}

const SCHEDULE_PROJECTION = {
  batchId: 1,
  classNumber: 1,
  type: 1,
  title: 1,
  scheduledAt: 1,
  durationMinutes: 1,
  meetingPlatform: 1,
  meetingUrl: 1,
  meetingPasscode: 1,
  venue: 1,
  instructorName: 1,
  status: 1,
  createdAt: 1,
  updatedAt: 1,
} as const;

type LeanSchedule = {
  _id: mongoose.Types.ObjectId;
  batchId: mongoose.Types.ObjectId;
  classNumber: number;
  type: ScheduleType;
  title: string;
  scheduledAt: Date;
  durationMinutes: number;
  meetingPlatform: MeetingPlatform;
  meetingUrl?: string | null;
  meetingPasscode?: string | null;
  venue?: string | null;
  instructorName: string;
  status: ScheduleStatus;
  createdAt: Date;
  updatedAt: Date;
};

function toScheduleDto(doc: LeanSchedule): ScheduleDto {
  return {
    id: doc._id.toString(),
    batchId: doc.batchId.toString(),
    classNumber: doc.classNumber,
    type: doc.type,
    title: doc.title,
    scheduledAt: new Date(doc.scheduledAt).toISOString(),
    durationMinutes: doc.durationMinutes,
    meetingPlatform: doc.meetingPlatform,
    meetingUrl: doc.meetingUrl ?? null,
    meetingPasscode: doc.meetingPasscode ?? null,
    venue: doc.venue ?? null,
    instructorName: doc.instructorName,
    status: doc.status,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

/** শিডিউল তালিকা ফিল্টারসহ আনে (সময়ক্রমে সাজানো) */
export async function listSchedules(
  input: z.infer<typeof listSchedulesQuerySchema>
): Promise<ScheduleDto[]> {
  await connectMongo();
  const filter: Record<string, unknown> = {};
  if (input.batchId) {
    const batchObjId = toObjectId(input.batchId);
    if (batchObjId) filter.batchId = batchObjId;
  }
  if (input.type) filter.type = input.type;
  if (input.status) filter.status = input.status;

  const rows = await ClassScheduleModel.find(filter, SCHEDULE_PROJECTION)
    .sort({ scheduledAt: 1 })
    .limit(input.limit)
    .lean<LeanSchedule[]>();

  return rows.map(toScheduleDto);
}

/** নতুন ক্লাস শিডিউল তৈরি করে (ডুপ্লিকেট non-cancelled ONLINE ক্লাস 409 রিটার্ন করবে) */
export async function createSchedule(
  input: z.infer<typeof createScheduleSchema>
): Promise<
  | { ok: true; schedule: ScheduleDto }
  | {
      ok: false;
      code: "BATCH_NOT_FOUND" | "DUPLICATE_ONLINE_CLASS";
      message: string;
    }
> {
  const batchObjId = toObjectId(input.batchId);
  if (!batchObjId) {
    return { ok: false, code: "BATCH_NOT_FOUND", message: "Batch not found." };
  }

  await connectMongo();
  // কেবল UPCOMING বা ACTIVE ব্যাচে নতুন শিডিউল তৈরি করা যাবে
  const batchExists = await BatchModel.exists({
    _id: batchObjId,
    status: { $in: ["UPCOMING", "ACTIVE"] },
  });
  if (!batchExists) {
    return {
      ok: false,
      code: "BATCH_NOT_FOUND",
      message: "Active or upcoming batch not found.",
    };
  }

  const isOnline = input.type === "ONLINE";
  try {
    const created = await ClassScheduleModel.create({
      batchId: batchObjId,
      classNumber: input.classNumber,
      type: input.type,
      title: input.title,
      scheduledAt: new Date(input.scheduledAt),
      durationMinutes: input.durationMinutes,
      meetingPlatform: input.meetingPlatform,
      meetingUrl: isOnline && input.meetingUrl ? canonicalizeMeetingUrl(input.meetingUrl) : null,
      meetingPasscode: isOnline ? input.meetingPasscode || null : null,
      venue: isOnline ? null : input.venue ?? null,
      instructorName: input.instructorName,
      status: input.status,
    });
    return { ok: true, schedule: toScheduleDto(created.toObject() as LeanSchedule) };
  } catch (err: unknown) {
    const mongoErr = err as { code?: number };
    if (mongoErr?.code === 11000) {
      return {
        ok: false,
        code: "DUPLICATE_ONLINE_CLASS",
        message: "An active online class with this number already exists in this batch.",
      };
    }
    throw err;
  }
}

/** ক্লাস শিডিউল আপডেট বা সফট-ক্যানসেল করে (status: "CANCELLED") */
export async function updateSchedule(
  id: string,
  input: z.infer<typeof updateScheduleSchema>
): Promise<
  | { ok: true; schedule: ScheduleDto }
  | {
      ok: false;
      code:
        | "INVALID_ID"
        | "NOT_FOUND"
        | "VALIDATION_ERROR"
        | "DUPLICATE_ONLINE_CLASS";
      message: string;
    }
> {
  const objectId = toObjectId(id);
  if (!objectId) {
    return { ok: false, code: "INVALID_ID", message: "Invalid schedule ID." };
  }

  await connectMongo();
  const existing = await ClassScheduleModel.findById(
    objectId,
    SCHEDULE_PROJECTION
  ).lean<LeanSchedule | null>();

  if (!existing) {
    return { ok: false, code: "NOT_FOUND", message: "Schedule not found." };
  }

  const nextPlatform = input.meetingPlatform ?? existing.meetingPlatform;
  const nextClassNumber = input.classNumber ?? existing.classNumber;
  const nextUrl =
    input.meetingUrl !== undefined ? input.meetingUrl : existing.meetingUrl ?? null;
  const nextVenue = input.venue !== undefined ? input.venue : existing.venue ?? null;

  // মার্জড স্টেটের ওপর পুনরায় ডোমেইন ভ্যালিডেশন
  if (existing.type === "ONLINE") {
    if (nextClassNumber > 12) {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Online class number must be between 1 and 12.",
      };
    }
    if (nextPlatform === "IN_PERSON") {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Online classes must use ZOOM or GOOGLE_MEET.",
      };
    }
    if (!nextUrl || !isAllowedMeetingUrl(nextUrl, nextPlatform)) {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Meeting URL must be an https:// Zoom or Google Meet link.",
      };
    }
  } else {
    if (existing.type === "PRACTICAL" && nextClassNumber > 4) {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Practical number must be between 1 and 4.",
      };
    }
    if (nextPlatform !== "IN_PERSON") {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Practical and camp sessions must be IN_PERSON.",
      };
    }
    if (!nextVenue || nextVenue.trim().length < 3) {
      return {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Venue is required for practical and medical camp sessions.",
      };
    }
  }

  const patch: Record<string, unknown> = {};
  if (input.classNumber !== undefined) patch.classNumber = input.classNumber;
  if (input.title !== undefined) patch.title = input.title;
  if (input.scheduledAt !== undefined) patch.scheduledAt = new Date(input.scheduledAt);
  if (input.durationMinutes !== undefined) patch.durationMinutes = input.durationMinutes;
  if (input.meetingPlatform !== undefined) patch.meetingPlatform = input.meetingPlatform;
  if (input.meetingUrl !== undefined) {
    patch.meetingUrl =
      existing.type === "ONLINE" && input.meetingUrl
        ? canonicalizeMeetingUrl(input.meetingUrl)
        : null;
  }
  if (input.meetingPasscode !== undefined) {
    patch.meetingPasscode = existing.type === "ONLINE" ? input.meetingPasscode || null : null;
  }
  if (input.venue !== undefined) {
    patch.venue = existing.type === "ONLINE" ? null : input.venue;
  }
  if (input.instructorName !== undefined) patch.instructorName = input.instructorName;
  const nextStatus = input.status ?? existing.status;
  if (input.status !== undefined) {
    patch.status = input.status;
  }
  // বাতিল হওয়া বা আগে থেকেই বাতিলকৃত ক্লাসে পাসকোড কখনোই সংরক্ষিত থাকবে না
  if (nextStatus === "CANCELLED") {
    patch.meetingPasscode = null;
  }

  try {
    const updated = await ClassScheduleModel.findByIdAndUpdate(
      objectId,
      { $set: patch },
      { returnDocument: "after", projection: SCHEDULE_PROJECTION }
    ).lean<LeanSchedule | null>();

    if (!updated) {
      return { ok: false, code: "NOT_FOUND", message: "Schedule not found." };
    }
    return { ok: true, schedule: toScheduleDto(updated) };
  } catch (err: unknown) {
    const mongoErr = err as { code?: number };
    if (mongoErr?.code === 11000) {
      return {
        ok: false,
        code: "DUPLICATE_ONLINE_CLASS",
        message: "An active online class with this number already exists in this batch.",
      };
    }
    throw err;
  }
}
