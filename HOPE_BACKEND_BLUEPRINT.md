# HOPE by AFF — Backend & System Architecture Blueprint

**Purpose:** This document is the single source of truth for the **Antigravity Architect** to plan and slice backend and dashboard features for the **HOPE by AFF (AFF Health Ambassador Programme)** web application. Every plan generated from this blueprint must be broken into small, unambiguous vertical slices executable by a lightweight Flash model (Kilo Code) without architectural guesswork.

---

## 1. Tech Stack & Core Architectural Principles

- **Framework:** Next.js (App Router) + TypeScript (Strict Mode)
- **Database:** MongoDB (via Mongoose or official MongoDB Node.js driver)
- **Validation:** Zod (strict schemas, strip unknown keys on all API boundaries)
- **Architecture Pattern:** Modular Monolith inside Next.js (`lib/<domain>/{types,schemas,repository,service}.ts` + `app/api/.../route.ts`)
- **Repository Pattern:** All database access must go through repository interfaces so business logic stays decoupled from persistence.
- **No Over-Engineering:** Keep state machines, eligibility calculations, and authorization checks in pure, testable TypeScript service functions.

---

## 2. Domain Rules & Curriculum Source of Truth

All business logic must strictly enforce the **updated curriculum (`finalized_curriculum.md`)**:

- **Target Participants:** Adolescent girls in **Classes 8–9**.
- **Programme Duration:** 16 weeks.
- **Batch Capacity:** Maximum **15 students** per batch (practicals run in groups of 5 under doctor supervision).
- **Curriculum Components:**
  1. **12 Online Theory Classes** (45 minutes each, with homework).
  2. **4 Offline Practical Trainings** (Basic First Aid, CPR & Emergency Response, Blood Pressure Measurement, Blood Glucose Screening Awareness).
  3. **Compulsory Medical Camp Volunteering** (at least 1 supervised shift at an AFF free medical camp).
  4. **Final Quiz** (knowledge assessment).
- **Certification Eligibility Rules:**
  - Online classes: Attend **$\ge 10$ of 12** classes and complete homework.
  - Practical trainings: Attend **all 4** and pass each skill check.
  - Medical camp: Attend and volunteer **at least once ($\ge 1$)**.
  - Final quiz: Score **$\ge 60\%$**.
- **Guiding Rule:** *Educate and refer, never diagnose.* The Health Ambassador certificate is completion recognition only—not a medical or first-aid licence.

---

## 3. Safeguarding, Privacy & Security Mandates

Because this platform serves minors (Classes 8–9), these rules are **non-negotiable**:

1. **Dual Consent Gate:** No student can be approved into a batch without both **Student Agreement/Assent** and verified **Parent/Guardian Consent** (all 5 checkboxes + name + date).
2. **Strict PII & Safeguarding Isolation:**
   - `accessibilityMedicalSafeguardingNotes`, guardian phone/email/address, emergency contacts, and DOB are **Admin-only**.
   - Never expose them in public endpoints, unauthenticated consent lookups, or public certificate verification.
3. **No 1-to-1 Messaging:** Do not build private adult-to-minor direct messaging features.
4. **No Class Recordings Storage:** Online classes are never recorded.
5. **Soft Delete Only:** Never hard-delete students, enrollments, or consent records. Use `isActive: false` / `status: "WITHDRAWN" | "ARCHIVED"` to preserve safeguarding audit trails.
6. **Batch-Scoped Meeting Links:** Zoom/Google Meet links and passcodes are visible **only** to authenticated, active students assigned to that specific batch.
7. **Security Hygiene:**
   - Hash all passwords (`bcrypt` or `argon2`) and all one-time tokens (`SHA-256` + `crypto.timingSafeEqual`).
   - Use `HttpOnly`, `Secure`, `SameSite=Lax` cookies for sessions.
   - Set `Referrer-Policy: no-referrer` and `Cache-Control: no-store` on sensitive/token routes.
   - Force password change on first login for admin-provisioned student accounts.

---

## 4. MongoDB Collections & Data Model

### 4.1 `enrollments` (Existing Flow — Migrating from In-Memory to MongoDB)
- `_id`: ObjectId / 24-char hex string (Reference ID)
- `status`: `"PENDING_GUARDIAN_CONSENT" | "CONSENTED" | "APPROVED" | "REJECTED" | "WITHDRAWN"`
- `student`: `{ fullName, dateOfBirth, age, schoolName, classGrade (8 | 9) }`
- `guardian`: `{ fullName, relationship, contactNumber, email, residentialAddressArea }`
- `emergencyContact`: `{ isDifferentFromGuardian, name?, contactNumber? }`
- `consultationSupport`: `{ accompanyingPreference ("parent" | "guardian" | "female_attendant"), accessibilityMedicalSafeguardingNotes? }`
- `studentAgreement`: `{ voluntaryJoin, understandsRoleAndCertificate, whatsappOtp: { method, phoneE164, verified (server-owned), verifiedAt? }, agreementDate }`
- `guardianConsent`: `{ completed, tokenHash, linkExpiresAt, consents: { enrolmentAndPracticals, safeguardingAndSafetySharing, medicalCampVolunteering, under18GynaecologistConsultation, certificateAndNonClinicalScope }, guardianName?, consentDate?, consentedAt? }`
- `linkedUserId`: ObjectId (nullable, set when Admin approves & provisions account)
- `createdAt`, `updatedAt`, `auditTrail[]`
- **Indexes:** `status`, `guardianConsent.tokenHash` (unique, sparse), `createdAt`

### 4.2 `users`
- `_id`: ObjectId
- `emailOrUsername`: string (unique, lowercase — e.g., student login ID or registered email)
- `passwordHash`: string
- `role`: `"ADMIN" | "STUDENT"`
- `fullName`: string
- `enrollmentId`: ObjectId (nullable, for students)
- `batchId`: ObjectId (nullable, assigned batch for students)
- `mustChangePassword`: boolean (`true` on initial admin provisioning)
- `isActive`: boolean (`true` by default; `false` for soft-deleted/suspended accounts)
- `lastLoginAt`, `createdAt`, `updatedAt`
- **Indexes:** `emailOrUsername` (unique), `role`, `batchId`

### 4.3 `batches`
- `_id`: ObjectId
- `code`: string (unique, e.g., `"HOPE-2026-B01"`)
- `name`: string (e.g., `"Batch 01 — Class 8–9"`)
- `maxCapacity`: number (default `15`)
- `startDate`, `endDate`: ISO date
- `status`: `"UPCOMING" | "ACTIVE" | "COMPLETED" | "ARCHIVED"`
- `studentIds`: ObjectId[] (or queried via `users.batchId`)
- `createdAt`, `updatedAt`

### 4.4 `classSchedules`
- `_id`: ObjectId
- `batchId`: ObjectId (ref: `batches`)
- `classNumber`: number (`1..12` for online, `1..4` for practical)
- `type`: `"ONLINE" | "PRACTICAL" | "CAMP"`
- `title`: string
- `scheduledAt`: ISO datetime
- `durationMinutes`: number (default `45` for online)
- `meetingPlatform`: `"ZOOM" | "GOOGLE_MEET" | "IN_PERSON"`
- `meetingUrl`: string (nullable, for online)
- `meetingPasscode`: string (nullable, for online)
- `venue`: string (nullable, for practical/camp)
- `instructorName`: string
- `status`: `"SCHEDULED" | "COMPLETED" | "CANCELLED"`
- `createdAt`, `updatedAt`
- **Indexes:** `(batchId, scheduledAt)`

### 4.5 `notices`
- `_id`: ObjectId
- `title`: string
- `body`: string
- `scope`: `"ALL_STUDENTS" | "BATCH"`
- `batchId`: ObjectId (nullable, required if `scope === "BATCH"`)
- `priority`: `"NORMAL" | "IMPORTANT"`
- `isPublished`: boolean
- `createdByAdminId`: ObjectId
- `createdAt`, `updatedAt`
- **Indexes:** `(scope, batchId, createdAt)`

### 4.6 `studentProgress`
- `_id`: ObjectId
- `studentUserId`: ObjectId (unique, ref: `users`)
- `batchId`: ObjectId (ref: `batches`)
- `onlineClasses`: Array of 12 items `{ classNumber: 1..12, attended: boolean, homeworkCompleted: boolean, markedByAdminId?, updatedAt? }`
- `practicals`: Array of 4 items `{ practicalNumber: 1..4, attended: boolean, skillCheckPassed: boolean, markedByAdminId?, updatedAt? }`
- `medicalCamp`: `{ attended: boolean, campDate?, supervisorName?, verifiedByAdminId? }`
- `finalQuiz`: `{ scorePercent: number | null, passed: boolean, recordedAt? }`
- `updatedAt`: ISO datetime
- **Indexes:** `studentUserId` (unique), `batchId`

### 4.7 `certificates`
- `_id`: ObjectId
- `certificateNumber`: string (unique, e.g., `"AFF-HOPE-2026-0001"`)
- `studentUserId`: ObjectId (unique)
- `studentFullName`: string (snapshot at issuance)
- `batchCode`: string (snapshot)
- `issuedAt`: ISO datetime
- `issuedByAdminId`: ObjectId
- `status`: `"VALID" | "REVOKED"`
- `revokedAt?`: ISO datetime
- **Indexes:** `certificateNumber` (unique)

---

## 5. Feature Specifications & User Flows

### 5.1 Authentication & Account Provisioning Flow
1. **No Public Self-Signup for Students:** Students only get accounts after Admin approval of a consented enrollment.
2. **Admin Provisioning:**
   - Admin opens a `CONSENTED` enrollment in `/admin/enrollments`.
   - Admin clicks **"Approve & Create Account"**, selects a Batch (optional at approval or assigned immediately), and confirms.
   - Backend generates a unique login ID (or uses registered email), a strong random **temporary password**, hashes it, creates the `users` record (`role: "STUDENT"`, `mustChangePassword: true`), initializes an empty `studentProgress` document, and updates enrollment status to `APPROVED`.
   - UI displays a one-time **"Copy Credentials for WhatsApp/Email"** modal containing: Login URL, Username/Email, and Temporary Password. (Plaintext password is never stored and cannot be viewed again; Admin can trigger a "Reset Temporary Password" if needed.)
3. **Student First Login:**
   - Student logs in at `/login`.
   - Because `mustChangePassword === true`, the app redirects them to `/change-password` before allowing access to `/dashboard`.

### 5.2 Student Dashboard (`/dashboard`)
Accessible only to authenticated, active `STUDENT` users (`mustChangePassword === false`):
- **Profile Summary:** Name, Class, School, Assigned Batch, Enrollment Reference ID.
- **Progress Overview:**
  - Online Classes completed (`X / 12`, target `>= 10`) + Homework status.
  - Practical Trainings passed (`X / 4`, target `4`).
  - Medical Camp volunteering status (`Completed` / `Pending`).
  - Final Quiz score (`X%`, target `>= 60%`).
  - Overall Certification Readiness indicator.
- **Upcoming Class Schedule:** Lists upcoming sessions for the student's batch with date/time, topic, instructor, and **Zoom / Google Meet join link + passcode** (with a one-click copy button).
- **Notice Board:** Displays published notices scoped to `ALL_STUDENTS` or the student's `batchId`, sorted newest first.

### 5.3 Admin Dashboard (`/admin`)
Accessible only to authenticated `ADMIN` users:
- **Admissions / Enrollments (`/admin/enrollments`):**
  - Filter by status (`PENDING_GUARDIAN_CONSENT`, `CONSENTED`, `APPROVED`, `REJECTED`).
  - View full student/guardian details and safeguarding notes.
  - Approve & provision student account, reject, or update student details.
- **Batch Management (`/admin/batches`):**
  - Create/edit batches (enforce `maxCapacity: 15`).
  - Assign/reassign approved students to batches.
- **Class Schedule Management (`/admin/schedules`):**
  - Create, edit, and cancel online/practical/camp sessions per batch.
  - Add/update Zoom or Google Meet URLs and passcodes.
- **Notice Management (`/admin/notices`):**
  - Create, edit, publish/unpublish, and delete notices (global or batch-specific).
- **Attendance & Progress Management (`/admin/progress`):**
  - Select a batch to view a roster grid.
  - Manually mark online class attendance + homework, practical attendance + skill check pass/fail, medical camp completion, and final quiz score.
- **Student Management (`/admin/students`):**
  - Update student info, reset temporary password, or deactivate/soft-remove student (`isActive: false`).
- **Certification (`/admin/certificates`):**
  - View students who meet all 4 criteria, issue unique certificate numbers, or revoke if necessary.

### 5.4 Public Certificate Verification (`/verify/[certificateNumber]`)
- Unauthenticated public route.
- Returns **only**: `status` (`VALID` / `REVOKED` / `NOT_FOUND`), `studentFullName`, `batchCode`, `issuedAt`, and the standard non-clinical disclaimer.

---

## 6. Phased Implementation Roadmap (For Antigravity Planning)

Antigravity must plan and execute these phases sequentially. **Do not start a new phase until the previous phase passes typecheck and verification tests.**

- **Phase 0: Enrollment Security Hardening & MongoDB Migration**
  - Fix audit findings (server-owned `whatsappOtp.verified`, token-gated `consent-status`, atomic consent state transition, `APP_BASE_URL` allowlist, security headers, rate limiter).
  - Implement `lib/db/mongodb.ts` connection helper and `MongoEnrollmentRepository` matching the existing repository interface.
- **Phase 1: Authentication, Sessions & RBAC**
  - `users` collection, password hashing, `HttpOnly` JWT/session cookie auth, `/api/auth/{login,logout,me,change-password}`, `middleware.ts` route protection, `/login` & `/change-password` pages, and a CLI seed script for the initial `ADMIN` user.
- **Phase 2: Admin Enrollment Review & Account Provisioning**
  - Admin enrollment list/detail APIs & UI, Approve & Provision flow, temporary password generator, Copy-to-WhatsApp/Email credentials modal, soft-deactivate student.
- **Phase 3: Batches, Class Schedules & Notices (Admin CRUD)**
  - `batches`, `classSchedules`, and `notices` repositories, Zod schemas, Admin APIs, and Admin management UIs.
- **Phase 4: Manual Attendance & Progress Tracking Engine**
  - `studentProgress` repository, pure eligibility evaluator (`evaluateCertificationEligibility`), Admin batch-roster attendance/progress grid API & UI.
- **Phase 5: Student Dashboard & Profile**
  - Student-scoped read APIs (`/api/student/{dashboard,schedules,notices,profile}`) enforcing `batchId` isolation, plus Student Dashboard UI.
- **Phase 6: Certificate Issuance & Public Verification**
  - `certificates` repository, Admin issuance/revocation endpoints, and public `/verify/[certificateNumber]` page.

---

## 7. Instructions for Antigravity Architect

When asked to plan any phase from this blueprint:
1. Break the phase into **3–5 small vertical slices** (e.g., Slice 1: Types/Schemas/Repo → Slice 2: Service/Business Logic → Slice 3: API Routes → Slice 4: UI).
2. For each slice, output:
   - Exact file paths to create or modify.
   - Exact Zod schemas and API request/response contracts.
   - Security/authorization checks required on every route.
   - A standalone **Kilo Code prompt** for that slice.
   - Verification commands (`npm run typecheck`, `curl` or Vitest checks).