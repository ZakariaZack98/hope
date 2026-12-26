import { EnrollmentDocument } from "./types"
import { getInMemoryEnrollmentRepository } from "./inMemoryRepository"
import { getMongoEnrollmentRepository } from "./mongoRepository"

/**
 * Repository interface for EnrollmentDocument persistence operations.
 */
export interface EnrollmentRepository {
  create(doc: EnrollmentDocument): Promise<EnrollmentDocument>
  findById(id: string): Promise<EnrollmentDocument | null>
  update(
    id: string,
    updater: (current: EnrollmentDocument) => EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" }
  ): Promise<EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" } | null>
  getAll(): Promise<Array<EnrollmentDocument>>
}

/**
 * Returns MongoEnrollmentRepository when MONGODB_URI is configured,
 * falling back to the in-memory adapter otherwise.
 */
export function getEnrollmentRepository(): EnrollmentRepository {
  if (process.env.MONGODB_URI) {
    return getMongoEnrollmentRepository()
  }
  return getInMemoryEnrollmentRepository()
}
