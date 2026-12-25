import { EnrollmentDocument } from "./types"
import { getInMemoryEnrollmentRepository } from "./inMemoryRepository"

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
 * Returns the singleton instance of the EnrollmentRepository.
 * 
 * TODO: When process.env.MONGODB_URI is configured, plug in MongoEnrollmentRepository here:
 * if (process.env.MONGODB_URI) {
 *   return new MongoEnrollmentRepository(process.env.MONGODB_URI)
 * }
 */
export function getEnrollmentRepository(): EnrollmentRepository {
  return getInMemoryEnrollmentRepository()
}
