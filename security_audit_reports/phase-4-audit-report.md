# HOPE by AFF — Phase 4 Security Audit Report (Second Pass)

**Date:** 2026-12-28  
**Scope:** Manual Attendance & Progress Tracking Engine (`lib/attendance/**`, `app/api/admin/attendance/**`, `app/api/admin/progress/**`, `app/admin/attendance/**`, `app/admin/progress/**`, `components/admin/AdminAttendanceClient.tsx`, `components/admin/AdminProgressClient.tsx`, `components/admin/AdminNav.tsx`, `components/admin/formatApiError.ts`)  
**Verification Run:** `node node_modules/typescript/bin/tsc --noEmit` (exit code `0`), `next build --webpack` (exit code `0`, `30/30` static pages generated), Node `assert` checks (`ALL_PHASE_4_ASSERT_CHECKS_PASSED`), and static hygiene scan (zero hits for `console.*`, `dangerouslySetInnerHTML`, `innerHTML`, `Math.random()`, `eval(`, `new Function`, hard-delete calls, `ObjectId.isValid`, or restricted PII field references in Phase 4 code; only the safety comment in `lib/attendance/model.ts` L55).

---

## 1. Previous Findings — Confirmation

| Previous Finding | Status | Verified Evidence |
| :--- | :--- | :--- |
| `hasValidOrigin()` running before `requireAdmin()` on `POST` | **Fixed** | `app/api/admin/attendance/route.ts` (L71–L94): order is now `requireAdmin()` → `hasValidOrigin()` → `rateLimit()`. Unauthenticated `POST` returns `401`. |
| `.strict()` `formErrors` dropped between API and UI | **Fixed** | `route.ts` returns both `fieldErrors` and `formErrors` (L111–L118); `components/admin/formatApiError.ts` (L62–L69) surfaces `formErrors` as plain text. |
| TOCTOU window in `bulkMarkAttendance()` | **Fixed** | `lib/attendance/service.ts` (L283–L396): `ClassScheduleModel`, `BatchModel`, `UserModel`, and `AttendanceModel.bulkWrite` all run inside `session.withTransaction()` with `{ session }` and `session.endSession()` in `finally`. `outcome = null` resets safely on retry. |
| Attendance allowed on `ARCHIVED` batches | **Fixed** | `BatchModel.findById(sch.batchId).select("status").session(session).lean()` blocks `!batch \|\| batch.status === "ARCHIVED"` with `409 BATCH_ARCHIVED`. |
| `getBatchProgressOverview()` querying inactive/removed students' attendance | **Fixed** | Scoped to `{ batchId: batchObjectId, studentUserId: { $in: activeStudentIds } }` and skipped when `activeStudentIds.length === 0`. |
| Schedule dropdown missing explicit `limit` | **Fixed** | `components/admin/AdminAttendanceClient.tsx` (L73) appends `&limit=100` (within `listSchedulesQuerySchema`'s `.max(200)` in `lib/schedules/service.ts` L59). |
| Rapid batch/schedule switch fetch race | **Fixed** | `AbortController` cleanup added to batch, schedule, and roster `useEffect` hooks in `AdminAttendanceClient.tsx`. |

---

## 2. Remaining / Minor Caveats (No Critical or High Issues)

| Severity | File / Area | Note |
| :--- | :--- | :--- |
| **Low** | `lib/attendance/service.ts` (L286) | `session.withTransaction()` requires a MongoDB **replica set** (works on Atlas; will throw on a standalone local `mongod`). |
| **Low** | `lib/enrollments/ratelimit.ts` (L29–L35) | *Skipped intentionally for now:* in-memory per-instance `Map` still prefixes keys with the first `X-Forwarded-For` IP (swap to Redis/Upstash before multi-instance prod). |
| **Low** | `lib/attendance/model.ts` (L74–L76) | *Skipped intentionally for now:* call `AttendanceModel.syncIndexes()` in your deploy script if `autoIndex` is disabled in production. |
| **Low** | `lib/attendance/service.ts` (L369) | *Skipped intentionally for now:* identical re-submissions still update `markedAt: now` (matches the UI column label `Last Saved`). |
| **Low** | `components/admin/AdminAttendanceClient.tsx` (L140–L165) | Tiny UX edge case: switching `batchId` while `handleSave()` is in flight lets `handleSave()`'s trailing `await loadRoster()` reload the previous `scheduleId` closure (not a security issue). |

---

## 3. Pre-Launch Checklist / Policy Reminders
- Run on a MongoDB replica set (e.g., Atlas) in staging/production to support `session.withTransaction()`.
- Call `AttendanceModel.syncIndexes()` in the deployment/index-sync script if `autoIndex` is disabled in production.
- Swap `rateLimit()` from in-memory `Map` to Redis/Upstash before multi-instance production scaling.
- Domain rule confirmed: `LATE` counts as attended (`present + late`); `EXCUSED`/`ABSENT`/`UNMARKED` do not; `certificateEligible` remains `false` (`quizPending: true`) until Final Quiz (≥ 60%) and practical skill checks are implemented.

---

## 4. Overall Verdict
**Phase 4 passes the security audit** — zero Critical, High, or open Medium vulnerabilities remain. All applied fixes are verified in code with no regressions introduced, and the codebase is ready to proceed to **Phase 5 (Student Dashboard & Profile)**.
