/**
 * ফাইল: lib/attendance/model.ts
 * বিবরণ: উপস্থিতি (Attendance) কালেকশনের Mongoose স্কিমা, টাইপ ও ইনডেক্স ডিফিনিশন।
 * নিয়ম: কোনো হার্ড-ডিলিট নেই; (scheduleId, studentUserId) ইউনিক ইনডেক্স ডুপ্লিকেট রোধ করে।
 */
import mongoose, { Schema, type Document, type Types } from "mongoose";

export const ATTENDANCE_STATUS_VALUES = [
  "PRESENT",
  "ABSENT",
  "LATE",
  "EXCUSED",
] as const;

export type AttendanceStatus = (typeof ATTENDANCE_STATUS_VALUES)[number];

export interface IAttendance extends Document {
  batchId: Types.ObjectId;
  scheduleId: Types.ObjectId;
  studentUserId: Types.ObjectId;
  status: AttendanceStatus;
  remarks: string | null;
  markedByAdminId: Types.ObjectId;
  markedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>(
  {
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      required: true,
    },
    scheduleId: {
      type: Schema.Types.ObjectId,
      ref: "ClassSchedule",
      required: true,
    },
    studentUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ATTENDANCE_STATUS_VALUES,
      required: true,
    },
    remarks: {
      type: String,
      default: null,
      trim: true,
      maxlength: 200, // প্লেইন টেক্সট, কখনো dangerouslySetInnerHTML দিয়ে রেন্ডার করা হবে না
    },
    markedByAdminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    markedAt: {
      type: Date,
      required: true,
      default: () => new Date(),
    },
  },
  {
    timestamps: true,
    collection: "attendance",
  }
);

// ইউনিক ইনডেক্স: একই সেশনে একই শিক্ষার্থীর একাধিক রেকর্ড রোধ ও আইডেমপোটেন্ট আপসার্ট নিশ্চিত করে
AttendanceSchema.index({ scheduleId: 1, studentUserId: 1 }, { unique: true });
AttendanceSchema.index({ batchId: 1, studentUserId: 1 });
AttendanceSchema.index({ scheduleId: 1, status: 1 });

export const AttendanceModel =
  mongoose.models.Attendance ||
  mongoose.model<IAttendance>("Attendance", AttendanceSchema);
