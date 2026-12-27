# HOPE by AFF — Phase 3 Security Audit Report (Batches, Schedules & Notices)

**Date:** 2026-12-27  
**Scope:** Phase 3 Admin CRUD & pre-Phase-3 hardening (`app/api/admin/{batches,schedules,notices,students}/**`, `app/admin/{batches,schedules,notices,enrollments}/page.tsx`, `app/admin/page.tsx`, `lib/batches/{model,service}.ts`, `lib/schedules/{model,service}.ts`, `lib/notices/{model,service}.ts`, `lib/admin/enrollments.ts`, `lib/auth/session.ts`, `lib/enrollments/ratelimit.ts`, `components/admin/{AdminNav,AdminBatchesClient,AdminSchedulesClient,AdminNoticesClient}.tsx`, `components/auth/LoginForm.tsx`, `next.config.ts`)  
**Verification Run:** `node node_modules/typescript/bin/tsc --noEmit` (exit code `0`), `node node_modules/next/dist/bin/next build --webpack` (exit code `0`, 26/26 static pages, after Slice A–C; `tsc --noEmit` re-run after N1–N4), automated route-guard check across all 9 Phase 3 files / 13 handlers (`PASS`), `isAllowedMeetingUrl` (12/12 `PASS`, including `:8443`), `isSafeMeetingHref` (9/9 `PASS`), `isValidIsoDate` (7/7 `PASS`), and XSS/`console.*`/hard-delete static scan (`0` flags).

---

## 1. Findings — Confirmation (After Slice A–C & N1–N4 Fixes)

| Finding | Status | Evidence |
| :--- | :--- | :--- |
| `assignStudentToBatch()` lacked `try/catch` rollback on DB errors | **Fixed** | Wrapped Steps 1–3 in `session.withTransaction()` with `{ session }` on every query, explicit `ASSIGN_CONFLICT` throw to abort, and `session.endSession()` in `finally` (`lib/batches/service.ts`). |
| `isActive: false`, `batchId: null`, and `studentCount` decrement not atomic | **Fixed** | Combined `isActive: false` + `batchId: null` and wrapped with `BatchModel.updateOne({ $inc: { studentCount: -1 } })` inside `session.withTransaction()` across `unassignStudentFromBatch()`, `releaseStudentBatchSeat()`, `updateAdminEnrollmentStatus()` (`WITHDRAWN`), and `deactivateLinkedStudentUser()` (`lib/batches/service.ts`, `lib/admin/enrollments.ts`). |
| `notices` allowed targeting `ARCHIVED` batches (and Slice B regression froze old notices) | **Fixed** | `createNotice()` excludes `status: "ARCHIVED"` batches and `AdminNoticesClient.tsx` filters them from the create dropdown. `updateNotice()` checks `status: { $ne: "ARCHIVED" }` only when `scopeChangedToBatch \|\| batchChanged \|\| input.isPublished === true`, allowing unpublish/archive of existing notices on archived batches (`lib/notices/service.ts`). |
| Publishing an already-archived notice succeeded | **Fixed** | `updateNotice()` returns `409 NOTICE_ARCHIVED` when `input.isPublished === true && nextIsArchived` (`lib/notices/service.ts`, `app/api/admin/notices/[id]/route.ts`). |
| `hasValidOrigin()` fell back to `request.nextUrl.origin` in prod | **Fixed** | Fails closed (`return false`) when `NODE_ENV === "production"` and `APP_BASE_URL` is missing or invalid (`lib/admin/enrollments.ts`). |
| `rateLimit()` ran pre-auth keyed by spoofable IP | **Fixed** | Moved after `requireAdmin()` keyed by `admin:${auth.user.id}:...` across all 13 handlers in all 9 Phase 3 API routes; `shortcut:` note added in `lib/enrollments/ratelimit.ts`. |
| Schedule batch status, port/canonical URL, passcode-on-cancel, and client URL guard | **Fixed** | `createSchedule()` requires `UPCOMING`/`ACTIVE` batches; `isAllowedMeetingUrl()` rejects non-standard ports (`parsed.port !== ""`) and stores canonical `parsed.href`; `updateSchedule()` clears `meetingPasscode: null` whenever `nextStatus === "CANCELLED"`; `AdminSchedulesClient.tsx` enforces `isSafeMeetingHref()` on both link render and **Copy Link**, and disables **Add Session** on non-active batches. |
| Invalid calendar dates & `GET /api/admin/batches/[id]` returning `404` on bad ID | **Fixed** | Added `isValidIsoDate()` (`Date.UTC` round-trip check) to `createBatchSchema`/`updateBatchSchema`; `GET /api/admin/batches/[id]` returns `400 INVALID_ID` on malformed IDs. |
| Same-second `passwordChangedAt` session window | **Fixed** | Added millisecond `iatMs` to `SessionPayload` / `signSessionToken()` and switched `getSessionUser()` to `>=` comparison with epoch fallback (`lib/auth/session.ts`). |
| Pre-Phase-3 controls (`LoginForm.tsx`, RBAC, PII projection, soft-delete, XSS) | **Verified** | `getSafeRedirectPath()` blocks `//evil.com`, `/\evil.com`, `https://evil.com`, `javascript:`; all 5 Admin pages enforce server-side `mustChangePassword` + `ADMIN` checks; `STUDENT_SUMMARY_PROJECTION` exposes strictly `{ id, fullName, email, batchId, isActive, mustChangePassword, lastLoginAt }`; zero hard-delete routes or XSS sinks found. |

---

## 2. Open / Residual Issues (Deferred by Choice)

| Severity | File / Location | Issue | Impact / Note | Fix (Before Production Launch) |
| :--- | :--- | :--- | :--- | :--- |
| **Low** | `lib/schedules/model.ts` (L122–L131) | Partial unique index cold-start race (`#8`) | MongoDB Atlas ≥ 6.0 supports `$in` in `partialFilterExpression`, but no deploy-time `syncIndexes()`/`init()` script guarantees the index exists before concurrent cold-start writes. | Run `ClassScheduleModel.syncIndexes()` (and Phase 3 model indexes) during deploy if `autoIndex` is disabled in prod. |
| **Low** | `app/api/admin/**` & `lib/auth/session.ts` | Pre-auth DB hit on valid non-admin cookies; theoretical clock edge case (`N5`) | Valid `STUDENT`/deactivated tokens hit `UserModel.findById()` before `requireAdmin()` rejects them (forged tokens fail HMAC locally with zero DB hit). On ultra-fast local DBs or NTP backward steps, `passwordChangedMs === iatMs` could rarely invalidate a freshly rotated cookie. Pre-Phase-3 `/api/admin/enrollments/**` routes still use pre-auth IP rate limiting. | Add a generous pre-auth IP limiter or Redis/Upstash adapter before scale; optionally pass `Math.max(Date.now(), now.getTime() + 1)` on password rotation. |

---

## 3. Pre-Launch Checklist / Policy Reminders
- Confirm `APP_BASE_URL` is set in production (and local `next start` tests), since `hasValidOrigin()` now fails closed without it.
- Confirm MongoDB Atlas cluster stays on replica set MongoDB ≥ 6.0 (required for `$in` in `partialFilterExpression` and `session.withTransaction()`).
- Run `syncIndexes()`/`createIndexes()` on deploy for `BatchModel`, `ClassScheduleModel`, and `NoticeModel` if `autoIndex` is disabled in production.
- Swap `lib/enrollments/ratelimit.ts` to Redis/Upstash before multi-instance scaling.
- Re-run live `curl` RBAC, missing-`Origin`, and concurrent 15th/16th-seat race checks against a running staging instance.

---

## 4. Overall Verdict
Phase 3 passes the security audit for staging/development use — **no Critical, High, or Medium issues remain** (only 2 deferred Low items: `#8` and `N5`).
