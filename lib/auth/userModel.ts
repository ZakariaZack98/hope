/**
 * ফাইল: lib/auth/userModel.ts
 * বিবরণ: ব্যবহারকারীর (User) ডেটাবেস স্কিমা, টাইপ এবং মডেল ডিফিনিশন।
 */
import mongoose, { Schema, Document, Types } from "mongoose";

// ব্যবহারকারীর রোল টাইপ (ADMIN বা STUDENT)
export type UserRole = "ADMIN" | "STUDENT";

// IUser ইন্টারফেস যা Mongoose Document কে প্রসারিত করে
export interface IUser extends Document {
  email: string;
  fullName: string;
  role: UserRole;
  enrollmentId: Types.ObjectId | null;
  batchId: Types.ObjectId | null;
  passwordHash: string;
  mustChangePassword: boolean;
  isActive: boolean;
  lastLoginAt: Date | null;
  passwordChangedAt: Date | null;
  resetOtpHash?: string | null;
  resetOtpExpiresAt?: Date | null;
  resetOtpAttempts?: number;
  createdAt: Date;
  updatedAt: Date;
}

// Mongoose স্কিমা ডিফিনিশন
const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["ADMIN", "STUDENT"],
      required: true,
    },
    enrollmentId: {
      type: Schema.Types.ObjectId,
      ref: "Enrollment",
      default: null,
    },
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      default: null,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false, // সিকিউরিটির জন্য ডিফল্টভাবে পাসওয়ার্ড হ্যাশ কুয়েরিতে আসবে না
    },
    mustChangePassword: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    passwordChangedAt: {
      type: Date,
      default: null,
    },
    resetOtpHash: {
      type: String,
      default: null,
      select: false, // কোনো DTO প্রজেকশনে কখনোই এক্সপোজ হবে না
    },
    resetOtpExpiresAt: {
      type: Date,
      default: null,
      select: false,
    },
    resetOtpAttempts: {
      type: Number,
      default: 0,
      select: false,
    },
  },
  {
    timestamps: true,
    collection: "users",
  }
);

// ইনডেক্স ডিফিনিশন পারফরম্যান্স ও ইউনিকনেস নিশ্চিত করার জন্য
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ role: 1, isActive: 1 });
// partialFilterExpression ensures multiple ADMIN users with enrollmentId: null never collide
UserSchema.index(
  { enrollmentId: 1 },
  { unique: true, partialFilterExpression: { enrollmentId: { $type: "objectId" } } }
);
UserSchema.index({ batchId: 1 });

// Next.js HMR-এর জন্য নিরাপদ UserModel এক্সপোর্ট
export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
