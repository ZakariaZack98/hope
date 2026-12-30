/**
 * ফাইল: lib/notices/model.ts
 * বিবরণ: নোটিশ (Notice) কালেকশনের Mongoose স্কিমা, টাইপ ও ইনডেক্স ডিফিনিশন।
 * নিয়ম: নোটিশ কখনো হার্ড-ডিলিট হবে না; কেবল soft-archive (isArchived: true) করা হবে।
 */
import mongoose, { Schema, type Document, type Types } from "mongoose";

export const NOTICE_SCOPE_VALUES = ["ALL_STUDENTS", "BATCH"] as const;
export type NoticeScope = (typeof NOTICE_SCOPE_VALUES)[number];

export const NOTICE_PRIORITY_VALUES = ["NORMAL", "IMPORTANT"] as const;
export type NoticePriority = (typeof NOTICE_PRIORITY_VALUES)[number];

export interface INotice extends Document {
  title: string;
  body: string;
  scope: NoticeScope;
  batchId: Types.ObjectId | null;
  priority: NoticePriority;
  isPublished: boolean;
  publishedAt: Date | null;
  isArchived: boolean;
  createdByAdminId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const NoticeSchema = new Schema<INotice>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    body: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    scope: {
      type: String,
      enum: NOTICE_SCOPE_VALUES,
      required: true,
      default: "ALL_STUDENTS",
    },
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      default: null,
    },
    priority: {
      type: String,
      enum: NOTICE_PRIORITY_VALUES,
      required: true,
      default: "NORMAL",
    },
    isPublished: {
      type: Boolean,
      required: true,
      default: false,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    isArchived: {
      type: Boolean,
      required: true,
      default: false,
    },
    createdByAdminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "notices",
  }
);

// ইনডেক্স: অ্যাডমিন লিস্ট ও Phase 5 স্টুডেন্ট নোটিশ বোর্ড উভয় কুয়েরির জন্য
NoticeSchema.index({ scope: 1, batchId: 1, isPublished: 1, createdAt: -1 });
NoticeSchema.index({ isArchived: 1, createdAt: -1 });
// ESR কম্পাউন্ড ইনডেক্স: স্টুডেন্ট ফিডের ফিল্টার ও priority/publishedAt/createdAt সর্ট কভার করে
NoticeSchema.index({
  isPublished: 1,
  isArchived: 1,
  scope: 1,
  batchId: 1,
  priority: 1,
  publishedAt: -1,
  createdAt: -1,
});

export const NoticeModel =
  mongoose.models.Notice || mongoose.model<INotice>("Notice", NoticeSchema);
