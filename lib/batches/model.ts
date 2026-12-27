/**
 * ফাইল: lib/batches/model.ts
 * বিবরণ: ব্যাচ (Batch) কালেকশনের Mongoose স্কিমা, টাইপ ও ইনডেক্স ডিফিনিশন।
 * সোর্স অব ট্রুথ: স্টুডেন্ট মেম্বারশিপ users.batchId-এ সংরক্ষিত (কোনো studentIds[] অ্যারে নয়)।
 */
import mongoose, { Schema, type Document } from "mongoose";

export const BATCH_STATUS_VALUES = [
  "UPCOMING",
  "ACTIVE",
  "COMPLETED",
  "ARCHIVED",
] as const;

export type BatchStatus = (typeof BATCH_STATUS_VALUES)[number];

export interface IBatch extends Document {
  code: string;
  name: string;
  maxCapacity: number;
  studentCount: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: BatchStatus;
  createdAt: Date;
  updatedAt: Date;
}

const BatchSchema = new Schema<IBatch>(
  {
    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      maxlength: 32,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    maxCapacity: {
      type: Number,
      required: true,
      default: 15,
      min: 1,
      max: 15, // ব্লুপ্রিন্ট অনুযায়ী সর্বোচ্চ ১৫ জন শিক্ষার্থী
    },
    studentCount: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    startDate: {
      type: String,
      required: true,
      trim: true,
    },
    endDate: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: BATCH_STATUS_VALUES,
      required: true,
      default: "UPCOMING",
    },
  },
  {
    timestamps: true,
    collection: "batches",
  }
);

// ইনডেক্স: ইউনিক ব্যাচ কোড এবং স্ট্যাটাস + শুরুর তারিখ অনুযায়ী লিস্ট সর্টিং
BatchSchema.index({ code: 1 }, { unique: true });
BatchSchema.index({ status: 1, startDate: -1 });

export const BatchModel =
  mongoose.models.Batch || mongoose.model<IBatch>("Batch", BatchSchema);
