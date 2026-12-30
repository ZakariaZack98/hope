/**
 * ফাইল: lib/student/service.ts
 * বিবরণ: স্টুডেন্ট ড্যাশবোর্ডের ব্যাচ-স্কোপড ও IDOR-মুক্ত রিড সার্ভিস লেয়ার।
 * নিরাপত্তা: প্রতিটি কুয়েরি কেবল DB-যাচাইকৃত session user.id ও user.batchId ব্যবহার করে;
 * কখনোই ক্লায়েন্ট প্যারামিটার বা সংবেদনশীল PII/সেফগার্ডিং নোট এক্সপোজ করে না।
 */
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import type { PublicUserDto } from "@/lib/auth/schemas";
import { BatchModel, type BatchStatus } from "@/lib/batches/model";
import {
  ClassScheduleModel,
  type MeetingPlatform,
  type ScheduleStatus,
  type ScheduleType,
} from "@/lib/schedules/model";
import { isAllowedMeetingUrl } from "@/lib/schedules/service";
import { NoticeModel, type NoticePriority, type NoticeScope } from "@/lib/notices/model";
import { AttendanceModel, type AttendanceStatus } from "@/lib/attendance/model";
import {
  calculateStudentProgress,
  type AttendanceLite,
  type ScheduleLite,
  type StudentProgressBreakdown,
} from "@/lib/attendance/progress";

export const studentNoticesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(100).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export interface StudentBatchSummaryDto {
  code: string;
  name: string;
  startDate: string;
  endDate: string;
  status: BatchStatus;
}

export interface StudentProfileDto {
  account: {
    id: string;
    fullName: string;
    email: string;
    lastLoginAt: string | null;
  };
  batch: StudentBatchSummaryDto | null;
  enrollment: {
    status: string;
    enrolledAt: string | null;
  } | null;
}

export interface StudentScheduleDto {
  id: string;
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
}

export interface StudentNoticeDto {
  id: string;
  title: string;
  body: string;
  scope: NoticeScope;
  priority: NoticePriority;
  publishedAt: string | null;
  createdAt: string;
}

export interface StudentAttendanceHistoryRow {
  scheduleId: string;
  type: ScheduleType;
  classNumber: number;
  title: string;
  scheduledAt: string;
  sessionStatus: ScheduleStatus;
  attendanceStatus: AttendanceStatus | null;
  remarks: string | null;
  markedAt: string | null;
}

export interface StudentProgressResponseDto {
  hasBatch: boolean;
  progress: StudentProgressBreakdown;
  history: StudentAttendanceHistoryRow[];
}

export interface StudentDashboardOverviewDto {
  profile: StudentProfileDto;
  nextSession: StudentScheduleDto | null;
  progress: StudentProgressBreakdown;
  latestNotices: StudentNoticeDto[];
}

/**
 * নোটিশ কুয়েরি ফিল্টার তৈরি করে (আইসোলেশন টেস্টের জন্য পিওর ফাংশন)।
 * - batchId না থাকলে কেবল ALL_STUDENTS দেখা যাবে।
 * - অপ্রকাশিত (isPublished: false) বা আর্কাইভড (isArchived: true) নোটিশ কখনো আসবে না।
 */
export function buildStudentNoticeFilter(
  batchObjectId: mongoose.Types.ObjectId | null
): Record<string, unknown> {
  const base: Record<string, unknown> = {
    isPublished: true,
    isArchived: false,
  };
  if (!batchObjectId) {
    return { ...base, scope: "ALL_STUDENTS" };
  }
  return {
    ...base,
    $or: [
      { scope: "ALL_STUDENTS" },
      { scope: "BATCH", batchId: batchObjectId },
    ],
  };
}

/**
 * সেশন অবজেক্টকে স্টুডেন্ট-নিরাপদ DTO-তে রূপান্তর করে।
 * CANCELLED সেশন বা অনিরাপদ/নন-allowlisted মিটিং URL হলে URL ও পাসকোড স্ট্রিপ করে null করে।
 */
export function sanitizeStudentSchedule(
  raw: {
    _id: mongoose.Types.ObjectId | string;
    classNumber: number;
    type: ScheduleType;
    title: string;
    scheduledAt: Date | string;
    durationMinutes: number;
    meetingPlatform: MeetingPlatform;
    meetingUrl?: string | null;
    meetingPasscode?: string | null;
    venue?: string | null;
    instructorName: string;
    status: ScheduleStatus;
  },
  batchActive = true
): StudentScheduleDto {
  const isOnlineScheduled =
    batchActive && raw.type === "ONLINE" && raw.status === "SCHEDULED";
  const safeUrl =
    isOnlineScheduled &&
    typeof raw.meetingUrl === "string" &&
    isAllowedMeetingUrl(raw.meetingUrl, raw.meetingPlatform)
      ? raw.meetingUrl
      : null;

  return {
    id: String(raw._id),
    classNumber: raw.classNumber,
    type: raw.type,
    title: raw.title,
    scheduledAt: new Date(raw.scheduledAt).toISOString(),
    durationMinutes: raw.durationMinutes,
    meetingPlatform: raw.meetingPlatform,
    meetingUrl: safeUrl,
    meetingPasscode: safeUrl ? (raw.meetingPasscode ?? null) : null,
    venue: raw.type === "ONLINE" ? null : (raw.venue ?? null),
    instructorName: raw.instructorName,
    status: raw.status,
  };
}

const OBJECT_ID_HEX_RE = /^[a-f0-9]{24}$/i;

function toObjectId(id: string | null | undefined): mongoose.Types.ObjectId | null {
  if (!id || !OBJECT_ID_HEX_RE.test(id)) return null;
  return new mongoose.Types.ObjectId(id);
}

/**
 * স্টুডেন্টের রিড-অনলি প্রোফাইল, নির্ধারিত ব্যাচ সারাংশ (studentCount ছাড়া)
 * এবং সংবেদনশীল ডেটা বাদে এনরলমেন্ট স্ট্যাটাস রিটার্ন করে।
 */
export async function getStudentProfile(user: PublicUserDto): Promise<StudentProfileDto> {
  await connectMongo();

  const batchOid = toObjectId(user.batchId);
  const enrollmentOid = toObjectId(user.enrollmentId);

  const [batchRaw, enrollmentRaw] = await Promise.all([
    batchOid
      ? BatchModel.findById(batchOid)
          .select("code name startDate endDate status")
          .lean()
      : Promise.resolve(null),
    enrollmentOid && mongoose.connection.db
      ? mongoose.connection.db
          .collection("enrollments")
          .findOne(
            { _id: enrollmentOid },
            { projection: { status: 1, createdAt: 1 } }
          )
      : Promise.resolve(null),
  ]);

  const b = batchRaw as {
    code: string;
    name: string;
    startDate: string;
    endDate: string;
    status: BatchStatus;
  } | null;

  const e = enrollmentRaw as {
    status?: string;
    createdAt?: string | Date;
  } | null;

  return {
    account: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt).toISOString() : null,
    },
    batch: b
      ? {
          code: b.code,
          name: b.name,
          startDate: b.startDate,
          endDate: b.endDate,
          status: b.status,
        }
      : null,
    enrollment: e?.status
      ? {
          status: e.status,
          enrolledAt: e.createdAt ? new Date(e.createdAt).toISOString() : null,
        }
      : null,
  };
}

/**
 * স্টুডেন্টের নিজস্ব ব্যাচের শিডিউল তালিকা (scheduledAt ক্রমে)।
 * batchId না থাকলে খালি তালিকা রিটার্ন করে।
 */
export async function getStudentSchedules(user: PublicUserDto): Promise<{
  batch: StudentBatchSummaryDto | null;
  items: StudentScheduleDto[];
}> {
  const batchOid = toObjectId(user.batchId);
  if (!batchOid) {
    return { batch: null, items: [] };
  }

  await connectMongo();

  const [batchRaw, scheduleRows] = await Promise.all([
    BatchModel.findById(batchOid)
      .select("code name startDate endDate status")
      .lean(),
    ClassScheduleModel.find({ batchId: batchOid })
      .select(
        "classNumber type title scheduledAt durationMinutes meetingPlatform meetingUrl meetingPasscode venue instructorName status"
      )
      .sort({ scheduledAt: 1 })
      .limit(200)
      .lean(),
  ]);

  const b = batchRaw as {
    code: string;
    name: string;
    startDate: string;
    endDate: string;
    status: BatchStatus;
  } | null;

  const batchActive =
    b !== null && b.status !== "ARCHIVED" && b.status !== "COMPLETED";

  const items = (
    scheduleRows as Array<{
      _id: mongoose.Types.ObjectId;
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
    }>
  ).map((row) => sanitizeStudentSchedule(row, batchActive));

  return {
    batch: b
      ? {
          code: b.code,
          name: b.name,
          startDate: b.startDate,
          endDate: b.endDate,
          status: b.status,
        }
      : null,
    items,
  };
}

/**
 * স্টুডেন্টের জন্য প্রকাশিত ও নন-আর্কাইভড নোটিশ ফিড (বাউন্ডেড পেজিনেশনসহ)।
 */
export async function getStudentNotices(
  user: PublicUserDto,
  query: { page: number; limit: number }
): Promise<{
  items: StudentNoticeDto[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}> {
  await connectMongo();

  const batchOid = toObjectId(user.batchId);
  const filter = buildStudentNoticeFilter(batchOid);
  const skip = (query.page - 1) * query.limit;

  const [rows, total] = await Promise.all([
    NoticeModel.find(filter)
      .select("title body scope priority publishedAt createdAt")
      .sort({ priority: 1, publishedAt: -1, createdAt: -1 })
      // priority: "IMPORTANT" < "NORMAL" বর্ণানুক্রমিকভাবে, তাই IMPORTANT আগে আসে
      .skip(skip)
      .limit(query.limit)
      .lean(),
    NoticeModel.countDocuments(filter),
  ]);

  const items: StudentNoticeDto[] = (
    rows as Array<{
      _id: mongoose.Types.ObjectId;
      title: string;
      body: string;
      scope: NoticeScope;
      priority: NoticePriority;
      publishedAt?: Date | null;
      createdAt: Date;
    }>
  ).map((n) => ({
    id: String(n._id),
    title: n.title,
    body: n.body,
    scope: n.scope,
    priority: n.priority,
    publishedAt: n.publishedAt ? new Date(n.publishedAt).toISOString() : null,
    createdAt: new Date(n.createdAt).toISOString(),
  }));

  return {
    items,
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / query.limit)),
  };
}

/**
 * কেবল লগইনকৃত স্টুডেন্টের নিজস্ব উপস্থিতি ও প্রগ্রেস হিসাব রিটার্ন করে।
 */
export async function getStudentProgress(
  user: PublicUserDto
): Promise<StudentProgressResponseDto> {
  const batchOid = toObjectId(user.batchId);
  const studentOid = toObjectId(user.id);
  if (!batchOid || !studentOid) {
    return {
      hasBatch: false,
      progress: calculateStudentProgress([], []),
      history: [],
    };
  }

  await connectMongo();

  const [schedulesRaw, marksRaw] = await Promise.all([
    ClassScheduleModel.find({
      batchId: batchOid,
      status: { $ne: "CANCELLED" },
    })
      .select("type classNumber title scheduledAt status")
      .sort({ scheduledAt: 1 })
      .lean(),
    AttendanceModel.find({
      batchId: batchOid,
      studentUserId: studentOid,
    })
      .select("scheduleId studentUserId status remarks markedAt")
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

  const markMap = new Map<string, AttendanceLite>();
  for (const m of marks) {
    markMap.set(m.scheduleId, m);
  }

  const history: StudentAttendanceHistoryRow[] = activeSchedules.map((sch) => {
    const m = markMap.get(sch.id);
    return {
      scheduleId: sch.id,
      type: sch.type,
      classNumber: sch.classNumber,
      title: sch.title,
      scheduledAt: sch.scheduledAt,
      sessionStatus: sch.status,
      attendanceStatus: m?.status ?? null,
      remarks: m?.remarks ?? null,
      markedAt: m?.markedAt ?? null,
    };
  });

  return {
    hasBatch: true,
    progress: calculateStudentProgress(activeSchedules, marks),
    history,
  };
}

/**
 * স্টুডেন্ট ড্যাশবোর্ড ওভারভিউ: ডুপ্লিকেট কুয়েরি ছাড়া একক Promise.all দিয়ে
 * প্রোফাইল, পরবর্তী ক্লাস, প্রগ্রেস সামারি ও সর্বশেষ ৫টি নোটিশ আনে।
 * (আগের ৭টি কুয়েরির বদলে সর্বোচ্চ ৫টি, অপ্রয়োজনীয় countDocuments বাদ দেওয়া হয়েছে)
 */
export async function getStudentDashboardOverview(
  user: PublicUserDto
): Promise<StudentDashboardOverviewDto> {
  await connectMongo();

  const batchOid = toObjectId(user.batchId);
  const enrollmentOid = toObjectId(user.enrollmentId);
  const studentOid = toObjectId(user.id);
  const noticeFilter = buildStudentNoticeFilter(batchOid);

  // প্রতিটি কালেকশনে একবার করে প্যারালাল রিড (কোনো ডুপ্লিকেট Batch বা ClassSchedule কুয়েরি নেই)
  const [batchRaw, enrollmentRaw, scheduleRows, marksRaw, noticeRows] = await Promise.all([
    batchOid
      ? BatchModel.findById(batchOid)
          .select("code name startDate endDate status")
          .lean()
      : Promise.resolve(null),
    enrollmentOid && mongoose.connection.db
      ? mongoose.connection.db
          .collection("enrollments")
          .findOne(
            { _id: enrollmentOid },
            { projection: { status: 1, createdAt: 1 } }
          )
      : Promise.resolve(null),
    batchOid
      ? ClassScheduleModel.find({ batchId: batchOid })
          .select(
            "classNumber type title scheduledAt durationMinutes meetingPlatform meetingUrl meetingPasscode venue instructorName status"
          )
          .sort({ scheduledAt: 1 })
          .limit(200)
          .lean()
      : Promise.resolve([]),
    batchOid && studentOid
      ? AttendanceModel.find({
          batchId: batchOid,
          studentUserId: studentOid,
        })
          .select("scheduleId studentUserId status remarks markedAt")
          .lean()
      : Promise.resolve([]),
    NoticeModel.find(noticeFilter)
      .select("title body scope priority publishedAt createdAt")
      .sort({ priority: 1, publishedAt: -1, createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const b = batchRaw as {
    code: string;
    name: string;
    startDate: string;
    endDate: string;
    status: BatchStatus;
  } | null;

  const e = enrollmentRaw as {
    status?: string;
    createdAt?: string | Date;
  } | null;

  const profile: StudentProfileDto = {
    account: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt).toISOString() : null,
    },
    batch: b
      ? {
          code: b.code,
          name: b.name,
          startDate: b.startDate,
          endDate: b.endDate,
          status: b.status,
        }
      : null,
    enrollment: e?.status
      ? {
          status: e.status,
          enrolledAt: e.createdAt ? new Date(e.createdAt).toISOString() : null,
        }
      : null,
  };

  const batchActive =
    b !== null && b.status !== "ARCHIVED" && b.status !== "COMPLETED";

  const rawSchedules = scheduleRows as Array<{
    _id: mongoose.Types.ObjectId;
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
  }>;

  const nowMs = Date.now();
  const nextRaw = batchActive
    ? (rawSchedules.find(
        (s) => s.status === "SCHEDULED" && new Date(s.scheduledAt).getTime() >= nowMs - 60 * 60 * 1000
      ) ?? null)
    : null;
  const nextSession = nextRaw ? sanitizeStudentSchedule(nextRaw, batchActive) : null;

  const activeSchedules: ScheduleLite[] = rawSchedules
    .filter((s) => s.status !== "CANCELLED")
    .map((s) => ({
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

  const latestNotices: StudentNoticeDto[] = (
    noticeRows as Array<{
      _id: mongoose.Types.ObjectId;
      title: string;
      body: string;
      scope: NoticeScope;
      priority: NoticePriority;
      publishedAt?: Date | null;
      createdAt: Date;
    }>
  ).map((n) => ({
    id: String(n._id),
    title: n.title,
    body: n.body,
    scope: n.scope,
    priority: n.priority,
    publishedAt: n.publishedAt ? new Date(n.publishedAt).toISOString() : null,
    createdAt: new Date(n.createdAt).toISOString(),
  }));

  return {
    profile,
    nextSession,
    progress: calculateStudentProgress(activeSchedules, marks),
    latestNotices,
  };
}
