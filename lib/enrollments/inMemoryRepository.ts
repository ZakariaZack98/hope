import { EnrollmentDocument } from "./types"
import { EnrollmentRepository } from "./repository"

declare global {
  var __hopeEnrollmentStore: Map<string, EnrollmentDocument> | undefined
}

function getStore(): Map<string, EnrollmentDocument> {
  if (!globalThis.__hopeEnrollmentStore) {
    globalThis.__hopeEnrollmentStore = new Map<string, EnrollmentDocument>()
  }
  return globalThis.__hopeEnrollmentStore
}

/**
 * In-memory implementation of EnrollmentRepository backed by a global Map
 * to survive Next.js dev HMR reloads.
 */
export class InMemoryEnrollmentRepository implements EnrollmentRepository {
  private store = getStore()

  async create(doc: EnrollmentDocument): Promise<EnrollmentDocument> {
    const cloned = structuredClone(doc)
    this.store.set(cloned._id, cloned)
    return structuredClone(cloned)
  }

  async findById(id: string): Promise<EnrollmentDocument | null> {
    const doc = this.store.get(id)
    if (!doc) return null
    return structuredClone(doc)
  }

  async update(
    id: string,
    updater: (current: EnrollmentDocument) => EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" }
  ): Promise<EnrollmentDocument | { ok: false; code: "ALREADY_CONSENTED" } | null> {
    const current = this.store.get(id)
    if (!current) return null

    const result = updater(structuredClone(current))
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      return result
    }

    const updated = result as EnrollmentDocument
    updated.updatedAt = new Date().toISOString()

    const clonedUpdated = structuredClone(updated)
    this.store.set(id, clonedUpdated)
    return structuredClone(clonedUpdated)
  }

  async getAll(): Promise<Array<EnrollmentDocument>> {
    return Array.from(this.store.values()).map((doc) => structuredClone(doc))
  }
}

let instance: InMemoryEnrollmentRepository | null = null

export function getInMemoryEnrollmentRepository(): InMemoryEnrollmentRepository {
  if (!instance) {
    instance = new InMemoryEnrollmentRepository()
  }
  return instance
}