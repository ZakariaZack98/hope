/**
 * ফাইল: lib/schedules/model.ts
 * বিবরণ: ক্লাস শিডিউল (ClassSchedule) কালেকশনের Mongoose স্কিমা, টাইপ ও ইনডেক্স ডিফিনিশন।
 * নিয়ম: (batchId, type, classNumber) ইউনিকনেস কেবল বাতিল-নয় এমন ONLINE ক্লাসের জন্য প্রযোজ্য।
 */
import mongoose, { Schema, type Document, type Types } from "mongoose";

export const SCHEDULE_TYPE_VALUES = ["ONLINE", "PRACTICAL", "CAMP"] as const;
export type ScheduleType = (typeof SCHEDULE_TYPE_VALUES)[number];

export const MEETING_PLATFORM_VALUES = [
  "ZOOM",
  "GOOGLE_MEET",
  "IN_PERSON",
] as const;
export type MeetingPlatform = (typeof MEETING_PLATFORM_VALUES)[number];

export const SCHEDULE_STATUS_VALUES = [
  "SCHEDULED",
  "COMPLETED",
  "CANCELLED",
] as const;
export type ScheduleStatus = (typeof SCHEDULE_STATUS_VALUES)[number];

export interface IClassSchedule extends Document {
  batchId: Types.ObjectId;
  classNumber: number;
  type: ScheduleType;
  title: string;
  scheduledAt: Date;
  durationMinutes: number;
  meetingPlatform: MeetingPlatform;
  meetingUrl: string | null;
  meetingPasscode: string | null;
  venue: string | null;
  instructorName: string;
  status: ScheduleStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ClassScheduleSchema = new Schema<IClassSchedule>(
  {
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      required: true,
    },
    classNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 50,
    },
    type: {
      type: String,
      enum: SCHEDULE_TYPE_VALUES,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    durationMinutes: {
      type: Number,
      required: true,
      default: 45,
      min: 10,
      max: 720,
    },
    meetingPlatform: {
      type: String,
      enum: MEETING_PLATFORM_VALUES,
      required: true,
    },
    meetingUrl: {
      type: String,
      default: null,
      trim: true,
    },
    meetingPasscode: {
      type: String,
      default: null,
      trim: true,
      maxlength: 64,
    },
    venue: {
      type: String,
      default: null,
      trim: true,
      maxlength: 240,
    },
    instructorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    status: {
      type: String,
      enum: SCHEDULE_STATUS_VALUES,
      required: true,
      default: "SCHEDULED",
    },
  },
  {
    timestamps: true,
    collection: "classSchedules",
  }
);

// ব্যাচ অনুযায়ী সময়ক্রমে শিডিউল কুয়েরির প্রধান ইনডেক্স
ClassScheduleSchema.index({ batchId: 1, scheduledAt: 1 });

// আংশিক ইউনিক ইনডেক্স: কেবল বাতিল-নয় এমন ONLINE ক্লাসের জন্য (PRACTICAL ৫ জনের গ্রুপ ও CAMP একাধিক হতে পারবে)
ClassScheduleSchema.index(
  { batchId: 1, type: 1, classNumber: 1 },
  {
    unique: true,
    partialFilterExpression: {
      type: "ONLINE",
      status: { $in: ["SCHEDULED", "COMPLETED"] },
    },
  }
);

export const ClassScheduleModel =
  mongoose.models.ClassSchedule ||
  mongoose.model<IClassSchedule>("ClassSchedule", ClassScheduleSchema);
