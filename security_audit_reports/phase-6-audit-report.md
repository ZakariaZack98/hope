# HOPE by AFF — Phase 6 Security Audit Report (Second Pass)

**Date:** 2026-12-28  
**Branch:** `feat/phase-6-certificates` (`main` untouched at `d4673c5`)  
**Scope:** Certificate Issuance & Public Verification (`lib/certificates/**`, `app/api/admin/certificates/**`, `app/api/student/certificates/**`, `app/api/certificates/**`, `app/admin/certificates/**`, `app/dashboard/certificates/**`, `app/verify/**`, `components/admin/AdminCertificatesClient.tsx`, `components/student/StudentCertificatesClient.tsx`, `components/certificates/CertificateVerifyClient.tsx`, `components/admin/AdminNav.tsx`, `components/student/StudentNav.tsx`, `next.config.ts`)  
**Verification Run:** `node node_modules/typescript/bin/tsc --noEmit` (exit code `0`), `next build --webpack` (exit code `0`, `45/45` static pages generated), Node `assert` checks (`ALL_PHASE_6_ASSERT_CHECKS_PASSED`), and static hygiene scan (zero hits for `console.*`, `dangerouslySetInnerHTML`, `innerHTML`, `document.write`, `window.open`, `Math.random()`, `eval(`, `new Function`, hard-delete calls, `ObjectId.isValid`, or restricted PII fields).

---

## 1. Previous Findings — Confirmation

| Previous Finding | Status | Verified Evidence |
| :--- | :--- | :--- |
| `hasValidOrigin()` running before `requireAdmin()` on both `POST` routes | **Fixed** | Both `app/api/admin/certificates/route.ts` (L68–L90) and `app/api/admin/certificates/[id]/revoke/route.ts` (L19–L41) execute `requireAdmin()` → `hasValidOrigin()` → `rateLimit()`. Unauthenticated `POST` returns `401`. |
| Zod `formErrors` dropped on `400 VALIDATION_ERROR` | **Fixed** | Both admin routes return `fieldErrors` and `formErrors`; `components/admin/formatApiError.ts` maps `BATCH_ARCHIVED`, `CERTIFICATE_ALREADY_ISSUED`, `ALREADY_REVOKED`, and `CODE_COLLISION`. |
| `outcome = null` not reset inside `withTransaction()` | **Fixed** | Reset at `lib/certificates/service.ts` (L190–L191). |
| Certificates allowed on `ARCHIVED` batches | **Fixed** | `batch.status === "ARCHIVED"` returns `409 BATCH_ARCHIVED` inside the transaction (L235–L242). |
| All `11000` errors mapped to `CERTIFICATE_ALREADY_ISSUED` | **Fixed** | Checks `mongoErr.keyPattern?.certificateCode` and returns `409 CODE_COLLISION` (L363–L377). |
| Loose `ObjectId.isValid()` in `getStudentCertificates()` | **Fixed** | Replaced with `OBJECT_ID_RE.test(user.id)` (zero `ObjectId.isValid` hits in Phase 6). |
| Student `REVOKED` certificate still printable | **Fixed** | `StudentCertificatesClient.tsx` shows a `REVOKED` alert banner, hides **Print / Save PDF**, adds `print:hidden` on revoked cards, never shows `revokedReason`, and wraps `cert.certificateCode` with `encodeURIComponent(...)`. |
| Admin `loadBatchData` missing `AbortController` & `encodeURIComponent` | **Fixed** | `AbortSignal` cleanup added in `AdminCertificatesClient.tsx` and verification links use `encodeURIComponent(cert.certificateCode)`. |
| `/dashboard/certificates` only checked `user.role === "ADMIN"` | **Fixed** | Now checks `if (user.role !== "STUDENT") redirect(user.role === "ADMIN" ? "/admin" : "/");`. |

---

## 2. New / Remaining Caveats (No Critical, High, or Medium Issues)

- **No new issues or regressions were introduced.**
- **Low / Pre-production reminders (non-blocking):**
  - SSR page `/verify/[code]` still has no in-app rate limit (only `/api/certificates/verify/[code]` is rate-limited); cover at the edge/reverse proxy before production launch.
  - `lib/enrollments/ratelimit.ts` remains an in-memory per-instance `Map` prefixing keys with `X-Forwarded-For` (swap to Redis/Upstash for multi-instance prod).
  - Run `CertificateModel.syncIndexes()` on deploy if `autoIndex` is disabled in production, and run on a MongoDB replica set (Atlas) for `session.withTransaction()`.
  - Practical skill-check pass/fail is not yet tracked separately in MongoDB (issuance currently enforces attendance thresholds + `finalQuizScore >= 60`).

---

## 3. Overall Verdict
**Phase 6 passes the security audit** on `feat/phase-6-certificates` — zero Critical, High, or Medium vulnerabilities remain, and `main` is untouched.
