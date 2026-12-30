import mongoose from "mongoose"
import { connectMongo } from "@/lib/db/mongoose"
import { EnrollmentDocument } from "./types"
import type { EnrollmentRepository } from "./repository"

type MongoEnrollmentDoc = Omit<EnrollmentDocument, "_id"> & {
  _id: mongoose.Types.ObjectId
}

function toDomainDoc(raw: MongoEnrollmentDoc): EnrollmentDocument {
  return {
    ...raw,
    _id: raw._id.toString(),
  }
}

function toObjectId(id: string): mongoose.Types.ObjectId | null {
  if (!mongoose.Types.ObjectId.isValid(id)) return null
  return new mongoose.Types.ObjectId(id)
}

/**
 * MongoDB-backed implementation of EnrollmentRepository using the shared Mongoose connection.
 */
class MongoEnrollmentRepository implements EnrollmentRepository {
  private indexesEnsured = false

  private async getCollection() {
    const conn = await connectMongo()
    const db = conn.connection.db
    if (!db) {
      throw new Error("MongoDB database instance is not available")
    }
    return db.collection<MongoEnrollmentDoc>("enrollments")
  }

  /**
   * কোল্ড-স্টার্ট রিকোয়েস্ট পাথে অতিরিক্ত লেটেন্সি এড়াতে ইনডেক্স তৈরি আলাদা হেল্পারে রাখা হলো।
   * প্রয়োজন হলে সিড/মাইগ্রেশন স্ক্রিপ্ট থেকে কল করা যাবে।
   */
  async ensureIndexes(): Promise<void> {
    if (this.indexesEnsured) return
    const col = await this.getCollection()
    this.indexesEnsured = true
    await Promise.all([
      col.createIndex({ "whatsappConsentWorkflow.consentTokenHash": 1 }, { unique: true, sparse: true }),
      col.createIndex({ status: 1, createdAt: -1 }),
      col.createIndex({ "student.classGrade": 1, status: 1 }),
      col.createIndex({ "guardian.contactNumberNormalized": 1 }),
    ]).catch(() => {
      this.indexesEnsured = false
    })
  }

  async create(doc: EnrollmentDocument): Promise<EnrollmentDocument> {
    const col = await this.getCollection()
    const objectId = toObjectId(doc._id) ?? new mongoose.Types.ObjectId()
    const mongoDoc: MongoEnrollmentDoc = {
      ...doc,
      _id: objectId,
    }
    await col.insertOne(mongoDoc)
    return toDomainDoc(mongoDoc)
  }

  async findById(id: string): Promise<EnrollmentDocument | null> {
    const objectId = toObjectId(id)
    if (!objectId) return null
    const col = await this.getCollection()
    const found = await col.findOne({ _id: objectId })
    return found ? toDomainDoc(found) : null
  }

  async update(
    id: string,
    updater: (current: EnrollmentDocument) => EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" }
  ): Promise<EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" } | null> {
    const objectId = toObjectId(id)
    if (!objectId) return null
    const col = await this.getCollection()

    const currentRaw = await col.findOne({ _id: objectId })
    if (!currentRaw) return null

    const current = toDomainDoc(currentRaw)
    const updated = updater(current)
    if ("ok" in updated) {
      return updated
    }

    const now = new Date().toISOString()
    const { _id: _omit, ...fieldsToSave } = updated
    const replaceResult = await col.replaceOne(
      {
        _id: objectId,
        status: currentRaw.status,
        updatedAt: currentRaw.updatedAt,
      },
      { ...fieldsToSave, updatedAt: now }
    )

    if (replaceResult.matchedCount === 0) {
      return { ok: false, code: "ALREADY_CONSENTED" }
    }

    return { ...updated, updatedAt: now }
  }

  // আনবাউন্ডেড ফুল-কালেকশন স্ক্যান ও টোকেন হ্যাশ লিক রোধে স্ট্রিক্ট প্রজেকশন ও লিমিট
  async getAll(): Promise<Array<EnrollmentDocument>> {
    const col = await this.getCollection()
    const docs = await col
      .find(
        {},
        {
          projection: {
            "whatsappConsentWorkflow.consentTokenHash": 0,
            "guardian.contactNumberNormalized": 0,
          },
        }
      )
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray()
    return docs.map(toDomainDoc)
  }
}

declare global {
  var __hopeMongoEnrollmentRepository: MongoEnrollmentRepository | undefined
}

export function getMongoEnrollmentRepository(): EnrollmentRepository {
  if (!globalThis.__hopeMongoEnrollmentRepository) {
    globalThis.__hopeMongoEnrollmentRepository = new MongoEnrollmentRepository()
  }
  return globalThis.__hopeMongoEnrollmentRepository
}
