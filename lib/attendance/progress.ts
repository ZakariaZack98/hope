/**
 * ফাইল: lib/attendance/progress.ts
 * বিবরণ: শিডিউল ও উপস্থিতি রেকর্ড থেকে ডাইনামিক প্রগ্রেস ও যোগ্যতা হিসাবের পিওর ফাংশন।
 * ব্লুপ্রিন্ট থ্রেশহোল্ড: Online >= 10/12, Practical = 4/4, Camp >= 1 (এবং Final Quiz >= 60%, যা এখনো আলাদা মডিউল)।
 */
import type { AttendanceStatus } from "./model";
import type { ScheduleType } from "@/lib/schedules/model";

export const ELIGIBILITY_THRESHOLDS = {
  onlineMinAttended: 10,
  onlineTargetTotal: 12,
  practicalMinAttended: 4,
  practicalTargetTotal: 4,
  campMinAttended: 1,
  campTargetTotal: 1,
} as const;

export interface ScheduleLite {
  id: string;
  type: ScheduleType;
  classNumber: number;
  title: string;
  scheduledAt: string;
  status: "SCHEDULED" | "COMPLETED" | "CANCELLED";
}

export interface AttendanceLite {
  scheduleId: string;
  studentUserId: string;
  status: AttendanceStatus;
  remarks: string | null;
  markedAt: string;
}

export interface StatusCounts {
  present: number;
  late: number;
  excused: number;
  absent: number;
  unmarked: number;
  attended: number; // present + late
  totalSessions: number;
  attendancePercent: number;
}

export interface StudentProgressBreakdown {
  overall: StatusCounts;
  byType: {
    ONLINE: StatusCounts;
    PRACTICAL: StatusCounts;
    CAMP: StatusCounts;
  };
  /** কেবল উপস্থিতি-ভিত্তিক যোগ্যতা (Online >= 10, Practical >= 4, Camp >= 1) */
  attendanceEligible: boolean;
  /** চূড়ান্ত সার্টিফিকেট যোগ্যতা: Final Quiz (>=60%) ও স্কিল চেক রেকর্ড এখনো যুক্ত না হওয়ায় ডিফল্ট false */
  certificateEligible: boolean;
  quizPending: boolean;
}

/** শূন্য দিয়ে ভাগ এড়িয়ে নিরাপদ শতাংশ (০..১০০, পূর্ণসংখ্যা) বের করে */
export function safePercent(attended: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((attended / total) * 100);
}

function emptyCounts(totalSessions: number): StatusCounts {
  return {
    present: 0,
    late: 0,
    excused: 0,
    absent: 0,
    unmarked: totalSessions,
    attended: 0,
    totalSessions,
    attendancePercent: 0,
  };
}

/**
 * নন-ক্যানসেলড শিডিউল ও নির্দিষ্ট শিক্ষার্থীর উপস্থিতি রেকর্ড থেকে
 * টাইপভিত্তিক (ONLINE/PRACTICAL/CAMP) ও সামগ্রিক প্রগ্রেস হিসাব করে।
 */
export function calculateStudentProgress(
  activeSchedules: ScheduleLite[],
  studentRecords: AttendanceLite[]
): StudentProgressBreakdown {
  const byScheduleId = new Map<string, AttendanceStatus>();
  for (const rec of studentRecords) {
    byScheduleId.set(rec.scheduleId, rec.status);
  }

  const byType: Record<ScheduleType, StatusCounts> = {
    ONLINE: emptyCounts(0),
    PRACTICAL: emptyCounts(0),
    CAMP: emptyCounts(0),
  };

  const overall = emptyCounts(0);

  for (const sch of activeSchedules) {
    if (sch.status === "CANCELLED") continue;
    const bucket = byType[sch.type];
    bucket.totalSessions += 1;
    overall.totalSessions += 1;

    const st = byScheduleId.get(sch.id);
    if (st === "PRESENT") {
      bucket.present += 1;
      bucket.attended += 1;
      overall.present += 1;
      overall.attended += 1;
    } else if (st === "LATE") {
      bucket.late += 1;
      bucket.attended += 1;
      overall.late += 1;
      overall.attended += 1;
    } else if (st === "EXCUSED") {
      bucket.excused += 1;
      overall.excused += 1;
    } else if (st === "ABSENT") {
      bucket.absent += 1;
      overall.absent += 1;
    } else {
      bucket.unmarked += 1;
      overall.unmarked += 1;
    }
  }

  for (const key of ["ONLINE", "PRACTICAL", "CAMP"] as const) {
    byType[key].attendancePercent = safePercent(
      byType[key].attended,
      byType[key].totalSessions
    );
  }
  overall.attendancePercent = safePercent(overall.attended, overall.totalSessions);

  // ব্লুপ্রিন্ট নিয়ম: Online >= 10, Practical >= 4, Camp >= 1
  const attendanceEligible =
    byType.ONLINE.attended >= ELIGIBILITY_THRESHOLDS.onlineMinAttended &&
    byType.PRACTICAL.attended >= ELIGIBILITY_THRESHOLDS.practicalMinAttended &&
    byType.CAMP.attended >= ELIGIBILITY_THRESHOLDS.campMinAttended;

  return {
    overall,
    byType,
    attendanceEligible,
    // চূড়ান্ত কুইজ (>= 60%) ও প্র্যাকটিক্যাল স্কিল-চেক ট্র্যাকিং যুক্ত না হওয়া পর্যন্ত false
    certificateEligible: false,
    quizPending: true,
  };
}
