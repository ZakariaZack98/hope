/**
 * MongoDB Indexes for the enrollments collection.
 *
 * Index definitions are typed for type-safety when building
 * index specifications for the MongoDB driver.
 */
export const ENROLLMENT_INDEXES = {
  /** Unique index on whatsappConsentWorkflow.consentTokenHash */
  consentTokenHash: {
    key: {
      "whatsappConsentWorkflow.consentTokenHash": 1,
    },
    unique: true,
  },

  /** Compound index: status ascending, createdAt descending */
  statusCreatedAt: {
    key: {
      status: 1,
      createdAt: -1,
    },
  },

  /** Compound index on student.classGrade and status */
  classGradeStatus: {
    key: {
      "student.classGrade": 1,
      status: 1,
    },
  },

  /** Lookup index on guardian.contactNumberNormalized */
  guardianContactNumberNormalized: {
    key: {
      "guardian.contactNumberNormalized": 1,
    },
  },

  /** Partial index note: expiry on whatsappConsentWorkflow.linkExpiresAt
   *  This is a partial index for documents where
   *  whatsappConsentWorkflow.deliveryStatus = "QUEUED".
   *  Implementation:
   *  db.enrollments.createIndex(
   *    { "whatsappConsentWorkflow.linkExpiresAt": 1 },
   *    { partialFilterExpression: { "whatsappConsentWorkflow.deliveryStatus": "QUEUED" } }
   *  )
   */
  linkExpiresAtPartial: {
    note:
      "Partial index on whatsappConsentWorkflow.linkExpiresAt for QUEUED delivery status documents",
    key: {
      "whatsappConsentWorkflow.linkExpiresAt": 1,
    },
    partialFilterExpression: {
      "whatsappConsentWorkflow.deliveryStatus": "QUEUED",
    },
  },
} as const