/**
 * ফাইল: lib/certificates/model.ts
 * বিবরণ: সার্টিফিকেট (Certificate) কালেকশনের Mongoose স্কিমা, টাইপ ও ইনডেক্স ডিফিনিশন।
 * নিয়ম: কোনো হার্ড-ডিলিট নেই; কেবল soft-revoke (status: "REVOKED") করা হবে।
 */
import mongoose, { Schema, type Document, type Types } from "mongoose";

export const CERTIFICATE_STATUS_VALUES = ["ISSUED", "REVOKED"] as const;
export type CertificateStatus = (typeof CERTIFICATE_STATUS_VALUES)[number];

export const PROGRAM_TITLE = "HOPE by AFF — Health Ambassador Programme";

export interface ICertificate extends Document {
  certificateCode: string;
  studentUserId: Types.ObjectId;
  batchId: Types.ObjectId;
  recipientName: string;
  batchCode: string;
  batchName: string;
  programTitle: string;
  attendancePercentSnapshot: number;
  finalQuizScoreSnapshot: number | null;
  status: CertificateStatus;
  issuedAt: Date;
  issuedByAdminId: Types.ObjectId;
  revokedAt: Date | null;
  revokedByAdminId: Types.ObjectId | null;
  revokedReason: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>(
  {
    certificateCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    studentUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      required: true,
    },
    recipientName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    batchCode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 32,
    },
    batchName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    programTitle: {
      type: String,
      required: true,
      default: PROGRAM_TITLE,
      maxlength: 160,
    },
    attendancePercentSnapshot: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    finalQuizScoreSnapshot: {
      type: Number,
      default: null,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: CERTIFICATE_STATUS_VALUES,
      required: true,
      default: "ISSUED",
    },
    issuedAt: {
      type: Date,
      required: true,
      default: () => new Date(),
    },
    issuedByAdminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
    revokedByAdminId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    revokedReason: {
      type: String,
      default: null,
      trim: true,
      maxlength: 300,
    },
  },
  {
    timestamps: true,
    collection: "certificates",
  }
);

// ইউনিক ভেরিফিকেশন কোড ইনডেক্স (এনুমারেশন রোধে ক্রিপ্টোগ্রাফিক র‍্যান্ডম কোড)
CertificateSchema.index({ certificateCode: 1 }, { unique: true });

// আংশিক ইউনিক ইনডেক্স: একই ব্যাচে একজন শিক্ষার্থীর একাধিক সক্রিয় ISSUED সার্টিফিকেট রোধ করে,
// তবে বাতিল (REVOKED) করার পর পুনরায় ইস্যু করার সুযোগ রাখে।
CertificateSchema.index(
  { studentUserId: 1, batchId: 1 },
  {
    unique: true,
    partialFilterExpression: { status: "ISSUED" },
  }
);

CertificateSchema.index({ batchId: 1, status: 1 });
// স্টুডেন্ট পোর্টালের সার্টিফিকেট লিস্ট (ISSUED ও REVOKED উভয়ই) issuedAt ক্রমে আনার ইনডেক্স
CertificateSchema.index({ studentUserId: 1, issuedAt: -1 });

export const CertificateModel =
  mongoose.models.Certificate ||
  mongoose.model<ICertificate>("Certificate", CertificateSchema);
