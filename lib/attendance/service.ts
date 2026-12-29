/**
 * ফাইল: lib/attendance/service.ts
 * বিবরণ: অ্যাডমিন ম্যানুয়াল অ্যাটেনডেন্স মার্কিং (bulkWrite upsert) ও ডাইনামিক প্রগ্রেস সার্ভিস লেয়ার।
 * প্রাইভেসি: স্টুডেন্ট DTO-তে কেবল { id, fullName, email, batchId, isActive } থাকে; কোনো PII বা সেফগার্ডিং নোট নেই।
 */
import mongoose from "mongoose";
import { z } from "zod";
import { connectMongo } from "@/lib/db/mongoose";
import { BatchModel } from "@/lib/batches/model";
import { ClassScheduleModel } from "@/lib/schedules/model";
import { UserModel } from "@/lib/auth/userModel";
import {
  ATTENDANCE_STATUS_VALUES,
  AttendanceModel,
  type AttendanceStatus,
} from "./model";
import {
  calculateStudentProgress,
  type AttendanceLite,
  type ScheduleLite,
  type StudentProgressBreakdown,
} from "./progress";

const objectIdString = z
  .string()
  .regex(/^[a-f0-9]{24}$/i, "Invalid ID format");

export const attendanceMarkItemSchema = z
  .object({
    studentUserId: objectIdString,
    status: z.enum(ATTENDANCE_STATUS_VALUES),
    remarks: z.string().trim().max(200).nullable().optional(),
  })
  .strict();

export const bulkMarkAttendanceSchema = z
  .object({
    scheduleId: objectIdString,
    marks: z
      .array(attendanceMarkItemSchema)
      .min(1, "At least one student mark is required")
      .max(15, "Maximum 15 students per batch submission"),
  })
  .strict()
  .superRefine((data, ctx) => {
    const seen = new Set<string>();
    for (let i = 0; i < data.marks.length; i++) {
      const id = data.marks[i].studentUserId.toLowerCase();
      if (seen.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Duplicate studentUserId in marks payload",
          path: ["marks", i, "studentUserId"],
        });
      }
      seen.add(id);
    }
  });

export type BulkMarkAttendanceInput = z.infer<typeof bulkMarkAttendanceSchema>;

export interface SafeStudentDto {
  id: string;
  fullName: string;
  email: string;
  batchId: string | null;
  isActive: boolean;
}

export interface SessionRosterItem {
  student: SafeStudentDto;
  status: AttendanceStatus | null;
  remarks: string | null;
  markedAt: string | null;
}

export interface SessionAttendanceResult {
  session: {
    id: string;
    batchId: string;
    type: "ONLINE" | "PRACTICAL" | "CAMP";
    classNumber: number;
    title: string;
    scheduledAt: string;
    status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
  };
  roster: SessionRosterItem[];
}

export interface StudentProgressRow {
  student: SafeStudentDto;
  progress: StudentProgressBreakdown;
}

export interface BatchProgressOverview {
  batch: {
    id: string;
    code: string;
    name: string;
    maxCapacity: number;
    status: string;
  };
  totals: {
    totalStudents: number;
    activeSessions: number;
    onlineSessions: number;
    practicalSessions: number;
    campSessions: number;
    averageAttendancePercent: number;
    attendanceEligibleCount: number;
  };
  students: StudentProgressRow[];
}

export interface StudentAttendanceHistoryItem {
  scheduleId: string;
  type: "ONLINE" | "PRACTICAL" | "CAMP";
  classNumber: number;
  title: string;
  scheduledAt: string;
  sessionStatus: "SCHEDULED" | "COMPLETED" | "CANCELLED";
  attendanceStatus: AttendanceStatus | null;
  remarks: string | null;
  markedAt: string | null;
}

export interface StudentProgressDetail {
  student: SafeStudentDto;
  batch: {
    id: string;
    code: string;
    name: string;
  } | null;
  progress: StudentProgressBreakdown;
  history: StudentAttendanceHistoryItem[];
}

function toSafeStudentDto(u: {
  _id: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  batchId?: mongoose.Types.ObjectId | null;
  isActive: boolean;
}): SafeStudentDto {
  return {
    id: String(u._id),
    fullName: u.fullName,
    email: u.email,
    batchId: u.batchId ? String(u.batchId) : null,
    isActive: Boolean(u.isActive),
  };
}

/**
 * নির্দিষ্ট সেশনের বিবরণ ও সংশ্লিষ্ট ব্যাচের সক্রিয় স্টুডেন্ট রোস্টার
 * পূর্বের উপস্থিতি মার্কের সাথে মার্জ করে রিটার্ন করে।
 */
export async function getSessionAttendanceRoster(
  scheduleId: string
): Promise<
  | { ok: true; data: SessionAttendanceResult }
  | { ok: false; code: "NOT_FOUND" }
> {
  await connectMongo();

  const sch = (await ClassScheduleModel.findById(scheduleId)
    .select("batchId type classNumber title scheduledAt status")
    .lean()) as {
    _id: mongoose.Types.ObjectId;
    batchId: mongoose.Types.ObjectId;
    type: "ONLINE" | "PRACTICAL" | "CAMP";
    classNumber: number;
    title: string;
    scheduledAt: Date;
    status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
  } | null;

  if (!sch) {
    return { ok: false, code: "NOT_FOUND" };
  }

  const [students, marks] = await Promise.all([
    UserModel.find({
      batchId: sch.batchId,
      role: "STUDENT",
      isActive: true,
    })
      .select("fullName email batchId isActive")
      .sort({ fullName: 1 })
      .lean(),
    AttendanceModel.find({ scheduleId: sch._id })
      .select("studentUserId status remarks markedAt")
      .lean(),
  ]);

  const markMap = new Map<
    string,
    { status: AttendanceStatus; remarks: string | null; markedAt: string }
  >();
  for (const m of marks as Array<{
    studentUserId: mongoose.Types.ObjectId;
    status: AttendanceStatus;
    remarks: string | null;
    markedAt: Date;
  }>) {
    markMap.set(String(m.studentUserId), {
      status: m.status,
      remarks: m.remarks ?? null,
      markedAt: new Date(m.markedAt).toISOString(),
    });
  }

  const roster: SessionRosterItem[] = (
    students as Array<{
      _id: mongoose.Types.ObjectId;
      fullName: string;
      email: string;
      batchId?: mongoose.Types.ObjectId | null;
      isActive: boolean;
    }>
  ).map((st) => {
    const safe = toSafeStudentDto(st);
    const existing = markMap.get(safe.id);
    return {
      student: safe,
      status: existing?.status ?? null,
      remarks: existing?.remarks ?? null,
      markedAt: existing?.markedAt ?? null,
    };
  });

  return {
    ok: true,
    data: {
      session: {
        id: String(sch._id),
        batchId: String(sch.batchId),
        type: sch.type,
        classNumber: sch.classNumber,
        title: sch.title,
        scheduledAt: new Date(sch.scheduledAt).toISOString(),
        status: sch.status,
      },
      roster,
    },
  };
}

/**
 * একটি সেশনের জন্য সর্বোচ্চ ১৫ জন শিক্ষার্থীর উপস্থিতি আইডেমপোটেন্ট bulkWrite আপসার্ট করে।
 * বাতিল সেশন এবং ক্রস-ব্যাচ / ইনঅ্যাক্টিভ / অ্যাডমিন ইউজার প্রত্যাখ্যান করে।
 */
export async function bulkMarkAttendance(
  adminUserId: string,
  input: BulkMarkAttendanceInput
): Promise<
  | { ok: true; matchedCount: number; upsertedCount: number; modifiedCount: number }
  | {
      ok: false;
      code:
        | "SCHEDULE_NOT_FOUND"
        | "SCHEDULE_CANCELLED"
        | "BATCH_ARCHIVED"
        | "INVALID_STUDENTS";
      message: string;
    }
> {
  await connectMongo();

  type BulkMarkResult =
    | { ok: true; matchedCount: number; upsertedCount: number; modifiedCount: number }
    | {
        ok: false;
        code:
          | "SCHEDULE_NOT_FOUND"
          | "SCHEDULE_CANCELLED"
          | "BATCH_ARCHIVED"
          | "INVALID_STUDENTS";
        message: string;
      };

  const session = await mongoose.startSession();
  let outcome: BulkMarkResult | null = null;

  try {
    await session.withTransaction(async () => {
      outcome = null;

      const sch = (await ClassScheduleModel.findById(input.scheduleId)
        .select("batchId status")
        .session(session)
        .lean()) as {
        _id: mongoose.Types.ObjectId;
        batchId: mongoose.Types.ObjectId;
        status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
      } | null;

      if (!sch) {
        outcome = {
          ok: false,
          code: "SCHEDULE_NOT_FOUND",
          message: "Class schedule not found.",
        };
        return;
      }

      if (sch.status === "CANCELLED") {
        outcome = {
          ok: false,
          code: "SCHEDULE_CANCELLED",
          message: "Attendance cannot be marked for a cancelled session.",
        };
        return;
      }

      const batch = (await BatchModel.findById(sch.batchId)
        .select("status")
        .session(session)
        .lean()) as { status: string } | null;

      if (!batch || batch.status === "ARCHIVED") {
        outcome = {
          ok: false,
          code: "BATCH_ARCHIVED",
          message: "Attendance cannot be marked for an archived batch.",
        };
        return;
      }

      const studentObjectIds = input.marks.map(
        (m) => new mongoose.Types.ObjectId(m.studentUserId)
      );

      // যাচাই: প্রতিটি আইডি অবশ্যই এই ব্যাচের সক্রিয় STUDENT হতে হবে
      const validStudents = (await UserModel.find({
        _id: { $in: studentObjectIds },
        batchId: sch.batchId,
        role: "STUDENT",
        isActive: true,
      })
        .select("_id")
        .session(session)
        .lean()) as Array<{ _id: mongoose.Types.ObjectId }>;

      if (validStudents.length !== input.marks.length) {
        outcome = {
          ok: false,
          code: "INVALID_STUDENTS",
          message:
            "One or more student IDs are invalid, inactive, not a student, or belong to another batch.",
        };
        return;
      }

      const adminObjectId = new mongoose.Types.ObjectId(adminUserId);
      const now = new Date();

      const ops = input.marks.map((mark) => ({
        updateOne: {
          filter: {
            scheduleId: sch._id,
            studentUserId: new mongoose.Types.ObjectId(mark.studentUserId),
          },
          update: {
            $set: {
              batchId: sch.batchId,
              status: mark.status,
              remarks:
                mark.remarks && mark.remarks.trim().length > 0
                  ? mark.remarks.trim()
                  : null,
              markedByAdminId: adminObjectId,
              markedAt: now,
            },
            $setOnInsert: {
              scheduleId: sch._id,
              studentUserId: new mongoose.Types.ObjectId(mark.studentUserId),
            },
          },
          upsert: true,
        },
      }));

      const result = await AttendanceModel.bulkWrite(ops, {
        ordered: false,
        session,
      });

      outcome = {
        ok: true,
        matchedCount: result.matchedCount,
        upsertedCount: result.upsertedCount,
        modifiedCount: result.modifiedCount,
      };
    });
  } finally {
    await session.endSession();
  }

  return outcome!;
}

/**
 * ব্যাচভিত্তিক ডাইনামিক প্রগ্রেস ওভারভিউ তৈরি করে (কোনো স্টেল কাউন্টার ছাড়াই)।
 */
export async function getBatchProgressOverview(
  batchId: string
): Promise<
  | { ok: true; data: BatchProgressOverview }
  | { ok: false; code: "BATCH_NOT_FOUND" }
> {
  await connectMongo();

  const batchObjectId = new mongoose.Types.ObjectId(batchId);
  const batch = (await BatchModel.findById(batchObjectId)
    .select("code name maxCapacity status")
    .lean()) as {
    _id: mongoose.Types.ObjectId;
    code: string;
    name: string;
    maxCapacity: number;
    status: string;
  } | null;

  if (!batch) {
    return { ok: false, code: "BATCH_NOT_FOUND" };
  }

  const [studentsRaw, schedulesRaw] = await Promise.all([
    UserModel.find({ batchId: batchObjectId, role: "STUDENT", isActive: true })
      .select("fullName email batchId isActive")
      .sort({ fullName: 1 })
      .lean(),
    ClassScheduleModel.find({
      batchId: batchObjectId,
      status: { $ne: "CANCELLED" },
    })
      .select("type classNumber title scheduledAt status")
      .sort({ scheduledAt: 1 })
      .lean(),
  ]);

  const activeStudentIds = (
    studentsRaw as Array<{ _id: mongoose.Types.ObjectId }>
  ).map((s) => s._id);

  // কেবল সক্রিয় শিক্ষার্থীদের উপস্থিতি রেকর্ড কুয়েরি করা (খালি হলে কুয়েরি স্কিপ)
  const attendanceRaw =
    activeStudentIds.length > 0
      ? await AttendanceModel.find({
          batchId: batchObjectId,
          studentUserId: { $in: activeStudentIds },
        })
          .select("scheduleId studentUserId status remarks markedAt")
          .lean()
      : [];

  const activeSchedules: ScheduleLite[] = (
    schedulesRaw as Array<{
      _id: mongoose.Types.ObjectId;
      type: "ONLINE" | "PRACTICAL" | "CAMP";
      classNumber: number;
      title: string;
      scheduledAt: Date;
      status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
    }>
  ).map((s) => ({
    id: String(s._id),
    type: s.type,
    classNumber: s.classNumber,
    title: s.title,
    scheduledAt: new Date(s.scheduledAt).toISOString(),
    status: s.status,
  }));

  const marksByStudent = new Map<string, AttendanceLite[]>();
  for (const m of attendanceRaw as Array<{
    scheduleId: mongoose.Types.ObjectId;
    studentUserId: mongoose.Types.ObjectId;
    status: AttendanceStatus;
    remarks: string | null;
    markedAt: Date;
  }>) {
    const key = String(m.studentUserId);
    const list = marksByStudent.get(key) ?? [];
    list.push({
      scheduleId: String(m.scheduleId),
      studentUserId: key,
      status: m.status,
      remarks: m.remarks ?? null,
      markedAt: new Date(m.markedAt).toISOString(),
    });
    marksByStudent.set(key, list);
  }

  let sumPercent = 0;
  let eligibleCount = 0;

  const students: StudentProgressRow[] = (
    studentsRaw as Array<{
      _id: mongoose.Types.ObjectId;
      fullName: string;
      email: string;
      batchId?: mongoose.Types.ObjectId | null;
      isActive: boolean;
    }>
  ).map((st) => {
    const dto = toSafeStudentDto(st);
    const progress = calculateStudentProgress(
      activeSchedules,
      marksByStudent.get(dto.id) ?? []
    );
    sumPercent += progress.overall.attendancePercent;
    if (progress.attendanceEligible) eligibleCount += 1;
    return { student: dto, progress };
  });

  const onlineSessions = activeSchedules.filter((s) => s.type === "ONLINE").length;
  const practicalSessions = activeSchedules.filter((s) => s.type === "PRACTICAL").length;
  const campSessions = activeSchedules.filter((s) => s.type === "CAMP").length;

  return {
    ok: true,
    data: {
      batch: {
        id: String(batch._id),
        code: batch.code,
        name: batch.name,
        maxCapacity: batch.maxCapacity,
        status: batch.status,
      },
      totals: {
        totalStudents: students.length,
        activeSessions: activeSchedules.length,
        onlineSessions,
        practicalSessions,
        campSessions,
        // প্রতিটি শিক্ষার্থীর attendancePercent ইতিমধ্যেই ০..১০০ স্কেলে, তাই আবার ১০০ দিয়ে গুণ করা যাবে না
        averageAttendancePercent:
          students.length > 0 ? Math.round(sumPercent / students.length) : 0,
        attendanceEligibleCount: eligibleCount,
      },
      students,
    },
  };
}

/**
 * একজন শিক্ষার্থীর সেশনভিত্তিক উপস্থিতি ইতিহাস ও প্রগ্রেস সামারি রিটার্ন করে।
 */
export async function getStudentProgressDetail(
  studentId: string
): Promise<
  | { ok: true; data: StudentProgressDetail }
  | { ok: false; code: "STUDENT_NOT_FOUND" }
> {
  await connectMongo();

  const studentObjectId = new mongoose.Types.ObjectId(studentId);
  const studentRaw = (await UserModel.findOne({
    _id: studentObjectId,
    role: "STUDENT",
  })
    .select("fullName email batchId isActive")
    .lean()) as {
    _id: mongoose.Types.ObjectId;
    fullName: string;
    email: string;
    batchId?: mongoose.Types.ObjectId | null;
    isActive: boolean;
  } | null;

  if (!studentRaw) {
    return { ok: false, code: "STUDENT_NOT_FOUND" };
  }

  const student = toSafeStudentDto(studentRaw);

  if (!studentRaw.batchId) {
    return {
      ok: true,
      data: {
        student,
        batch: null,
        progress: calculateStudentProgress([], []),
        history: [],
      },
    };
  }

  const [batchRaw, schedulesRaw, marksRaw] = await Promise.all([
    BatchModel.findById(studentRaw.batchId)
      .select("code name")
      .lean(),
    ClassScheduleModel.find({
      batchId: studentRaw.batchId,
      status: { $ne: "CANCELLED" },
    })
      .select("type classNumber title scheduledAt status")
      .sort({ scheduledAt: 1 })
      .lean(),
    AttendanceModel.find({
      batchId: studentRaw.batchId,
      studentUserId: studentObjectId,
    })
      .select("scheduleId studentUserId status remarks markedAt")
      .lean(),
  ]);

  const activeSchedules: ScheduleLite[] = (
    schedulesRaw as Array<{
      _id: mongoose.Types.ObjectId;
      type: "ONLINE" | "PRACTICAL" | "CAMP";
      classNumber: number;
      title: string;
      scheduledAt: Date;
      status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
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

  const history: StudentAttendanceHistoryItem[] = activeSchedules.map((sch) => {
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

  const batch = batchRaw as {
    _id: mongoose.Types.ObjectId;
    code: string;
    name: string;
  } | null;

  return {
    ok: true,
    data: {
      student,
      batch: batch
        ? { id: String(batch._id), code: batch.code, name: batch.name }
        : null,
      progress: calculateStudentProgress(activeSchedules, marks),
      history,
    },
  };
}
