# HOPE by AFF — Phase 2 Security Audit Report (Second Pass)

**Date:** 2026-12-26  
**Scope:** Admin Enrollment Review, Approval, and Student Account Provisioning (`app/api/admin/**`, `app/admin/**`, `lib/admin/enrollments.ts`, `lib/auth/**`, `components/admin/AdminEnrollmentsClient.tsx`, `proxy.ts`, `lib/enrollments/mongoRepository.ts`, `next.config.ts`)  
**Verification Run:** `tsc --noEmit` (exit code `0`), static scan across Phase 2 files (zero hits for `console.*`, `dangerouslySetInnerHTML`, `innerHTML`, `Math.random()`, `eval(`, `new Function`, or `ObjectId.isValid`), and `app/api/enrollments/debug/route.ts` confirmed deleted (`Test-Path` = `False`).

---

## 1. Previous Findings — Confirmation

| Previous Finding | Status | Evidence |
| :--- | :--- | :--- |
| Unauthenticated `/api/enrollments/debug` MongoDB dump | **Fixed** | File deleted (`git status`: `D app/api/enrollments/debug/route.ts`). |
| `requireAdmin()` returning `403` for unauth & ignoring `mustChangePassword` | **Fixed** | Returns `401` when `!user`, `403` when `role !== "ADMIN" \|\| mustChangePassword` in `lib/admin/enrollments.ts` (L141–L149). |
| Missing `rateLimit()`, `Origin` check, and `try/catch` on admin routes | **Fixed** | Wired into all 4 handlers under `app/api/admin/enrollments/**` with `AUTH_SECURITY_HEADERS`. |
| Missing `exp` token never expiring | **Fixed** | `typeof payload.exp !== "number" \|\| now >= payload.exp` in `lib/auth/session.ts` (L125). |
| Loose `ObjectId.isValid()` accepting 12-char strings | **Fixed** | Strict `/^[a-f0-9]{24}$/i` in `toObjectId()` and search/lookup sites. |
| Approval missing 5 individual guardian consent checks | **Fixed** | All 5 `guardianConsent.consents.*: true` plus `guardianName`/`consentDate` enforced in `findOneAndUpdate`. |
| `linkedUserId` stored as string & unconditional rollback | **Fixed** | Stored as `mongoose.Types.ObjectId`; rollback scoped to `status: "APPROVED"` with no linked user. |
| Weak temp password entropy & unsafe `APP_BASE_URL` fallback | **Fixed** | `crypto.randomBytes(12).toString("base64url")` (96 bits); `approve/route.ts` fails closed with `500` in prod when `APP_BASE_URL` is missing. |
| Missing transition guard & uncoupled withdrawal deactivation | **Fixed** | `updateAdminEnrollmentStatus` blocks transitions from `WITHDRAWN` and same-status no-ops, and soft-deactivates the linked `STUDENT` user on `WITHDRAWN`. |
| Duplicate audit events on repeated deactivate | **Fixed** | `UserModel.updateOne` filters `isActive: true`; audit pushed only when `modifiedCount === 1`. |
| Unbounded `page` parameter | **Fixed** | Capped at `.max(1000)` in `adminListQuerySchema`. |
| Blind `replaceOne` in `MongoEnrollmentRepository.update()` | **Fixed** | Filtered by previous `status` and `updatedAt`; returns `ALREADY_CONSENTED` on `matchedCount === 0`. |
| Missing security headers on `/admin/*` & `/api/admin/*` | **Fixed** | `nosniff`, `DENY`, `no-referrer`, `no-store` added in `next.config.ts` (L21–L38). |

---

## 2. New / Residual Issues Found in Second Pass

| Severity | File / Location | Issue | Impact / Note | Fix (Before Production Launch) |
| :--- | :--- | :--- | :--- | :--- |
| **Medium** | `lib/admin/enrollments.ts` (L397–L454, L501–L526) | Step 2 (`UserModel.create`) and step 3 (`linkedUserId` update) are still not inside a MongoDB transaction | Crash/network drop between step 2 and step 3 leaves an orphaned `STUDENT` user with `APPROVED` enrollment and `linkedUserId: null`. Same pattern exists between `WITHDRAWN` and `UserModel.updateOne`. | Wrap multi-collection writes in `session.withTransaction()` once running on a replica set (e.g., MongoDB Atlas). |
| **Medium** | `lib/admin/enrollments.ts` (L501–L502) | `updateAdminEnrollmentStatus` still permits `APPROVED` → `REVIEW_REQUIRED` while leaving the linked student account `isActive: true` | Policy gap: an approved student placed under safeguarding review keeps dashboard access unless the admin also manually clicks Deactivate. | Either block `APPROVED` → `REVIEW_REQUIRED`, or auto-deactivate/flag `isActive: false` on safeguarding review. |
| **Low** | `app/admin/enrollments/page.tsx` (L6–L13), `app/admin/page.tsx` (L4–L8) | Server Components don't check `user.mustChangePassword` | `proxy.ts` checks JWT `mcp`, while `requireAdmin()` checks DB `mustChangePassword`. If an admin's DB flag is flipped to `true` mid-session, the page shell still renders before API calls return `403`. | Add `if (user.mustChangePassword) redirect("/change-password");` in both pages. |
| **Low** | `lib/admin/enrollments.ts` (L115–L124) | `hasValidOrigin()` prefers `process.env.APP_BASE_URL` even in local dev | If `.env.local` sets `APP_BASE_URL` to a non-localhost domain, local `POST`/`PATCH` calls from `localhost:3000` will fail with `403 INVALID_ORIGIN`. | Use `process.env.APP_BASE_URL` only when `NODE_ENV === "production"` (or match an allowlist of `APP_BASE_URL` + `request.nextUrl.origin` in dev). |
| **Low** | `lib/admin/enrollments.ts` (L356–L357) | `$ne: ""` accepts whitespace-only `guardianName` / `consentDate` | Won't happen via Zod API submit, only on manually edited/corrupted DB docs. | Use `$regex: "\\S"` if you want strict non-whitespace enforcement in MongoDB. |
| **Low** | `lib/enrollments/mongoRepository.ts` (L99–L101) | Optimistic-lock miss always returns `code: "ALREADY_CONSENTED"` | Semantically inaccurate if ever triggered from non-consent `update()` (like delivery-status update in `createEnrollment()`), though currently harmless because that return value isn't surfaced. | Rename/add a `CONFLICT` code if more callers use `repo.update()`. |
| **Low** | `lib/enrollments/ratelimit.ts` (L29–L31) | In-memory limiter trusts first `x-forwarded-for` IP | Per-instance only and spoofable if not deployed behind a reverse proxy that strips/overwrites `x-forwarded-for`. Acceptable for current stage; move to Redis/edge limiter before scale. | Swap backend adapter when deploying multi-instance. |

---

## 3. Pre-Launch Checklist / Policy Reminders
- Wrap approval and withdrawal cross-collection writes in MongoDB transactions (`session.withTransaction()`).
- Decide whether `APPROVED` → `REVIEW_REQUIRED` should automatically set `isActive: false` on the linked student account.
- Re-enable `studentAgreement.whatsappOtp.verified: true` in `approveAndProvisionEnrollment` once WhatsApp OTP verification is implemented.
- Ensure `UserModel.syncIndexes()` runs on deployment if Mongoose `autoIndex` is disabled in production.

---

## 4. Overall Verdict
Phase 2 passes the security audit for staging/development use — **no Critical or High issues remain**.
