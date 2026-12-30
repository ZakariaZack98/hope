# HOPE by AFF — Final Pre-Deployment Security Audit Report

**Date:** 2026-12-30  
**Target Domain:** `https://hope.asianfertilityfoundation.org` (Vercel + MongoDB Atlas)  
**Branch / Base Commit:** `main` (`3e797cc` — includes Phases 0–6 + `perf/optimize-speed`)  
**Scope:** Whole codebase (`app/**`, `components/**`, `lib/**`, `proxy.ts`, `next.config.ts`, `.gitignore`, `package.json`)

---

## 1. Go / No-Go Deployment Verdict

**VERDICT: CONDITIONAL GO**

Zero Critical or High application vulnerabilities remain, zero secrets/URIs are hardcoded, zero `.env` files are tracked in Git, and `tsc --noEmit` + `next build --webpack` pass cleanly after the pre-deploy hardening fixes below.

Complete the remaining **operational** steps in Section 4 (MongoDB Atlas index sync, Vercel env vars with `EXPOSE_MOCK_CONSENT_LINK` unset, and running `npm audit --omit=dev` online) before opening traffic to real students.

---

## 2. Regression Check Summary (All Audit Reports + Phase 6 + `perf/optimize-speed`)

| Change / Area | Status | Notes |
| :--- | :--- | :--- |
| `lib/auth/session.ts` CryptoKey memoization (`3e797cc`) | **PASS** | Cached by `{ secret, promise }`, checks `cachedSigningKey.secret === secret` (safe on rotation), clears cache on `.catch()`, non-extractable (`false`), millisecond `iatMs` check intact. |
| `lib/student/service.ts` query deduplication (`3e797cc`) | **PASS** | All 5 parallel queries in `getStudentDashboardOverview()` derive IDs strictly from DB-verified `user`; `batchActive` gates `nextSession` and `sanitizeStudentSchedule()`. |
| `app/dashboard/page.tsx` SSR `initialData` hydration (`3e797cc`) | **PASS** | Serializes only plain `StudentDashboardOverviewDto` (no Mongoose docs, `ObjectId`s, `studentCount`, peer data, guardian PII, or safeguarding notes). Protected by `Cache-Control: no-store`. |
| `lib/enrollments/formatters.ts` extraction (`3e797cc`) | **PASS** | Pure phone/date/age helpers only; zero server/DB logic leaked into client bundles. |
| `lib/enrollments/mongoRepository.ts` (`3e797cc`) | **ACTION NEEDED** | `getAll()` projection (`consentTokenHash: 0`, `contactNumberNormalized: 0`) and `.limit(100)` intact; `ensureIndexes()` must be run manually against Atlas before go-live. |
| Phase 6 (`d54b85d` merged via `a1a51ff`) | **PASS** | All Phase 6 security fixes remain intact; `CertificateModel` gained `{ studentUserId: 1, issuedAt: -1 }`. |
| Git hygiene & secret scan | **PASS** | Zero `.env` files tracked, zero hardcoded secrets/URIs/tokens, zero `console.*`, zero hard-delete calls, zero `eval(`/`new Function`/`Math.random()`. |

---

## 3. Pre-Deploy Hardening Fixes Applied

| Issue | Severity | Fix Applied | File(s) |
| :--- | :--- | :--- | :--- |
| Missing `robots.txt` & `noindex` on consent/password pages | **Medium** | Added `app/robots.ts` disallowing `/admin`, `/dashboard`, `/enroll/consent`, `/login`, `/change-password`, `/verify`, and `/api/`; added `robots: { index: false, follow: false }` metadata to `/enroll/consent/[id]/page.tsx` and `/change-password/page.tsx`. | `app/robots.ts`, `app/enroll/consent/[id]/page.tsx`, `app/change-password/page.tsx` |
| `POST /api/enrollments` silently fell back to `request.nextUrl.origin` when `APP_BASE_URL` missing in prod | **Medium** | Now fails closed in production with `500 MISCONFIGURED_APP_BASE_URL` + `AUTH_SECURITY_HEADERS` (also validates URL origin format). | `app/api/enrollments/route.ts` |
| `POST /api/auth/change-password` lacked explicit `Origin` check | **Medium** | Added `hasValidOrigin(request)` immediately after `getSessionUser()`, returning `403 INVALID_ORIGIN` + `AUTH_SECURITY_HEADERS`. | `app/api/auth/change-password/route.ts` |
| Incomplete clickjacking/`nosniff`/`no-store` headers on auth & consent routes | **Low** | Extended `next.config.ts` with `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store` for `/login`, `/change-password`, `/enroll/consent/:path*`, and `/api/auth/:path*`. | `next.config.ts` |
| Unused template route `/api/hello` | **Low** | Deleted `app/api/hello/route.ts` after verifying zero internal references. | `app/api/hello/route.ts` (deleted) |

---

## 4. Remaining Operational / Post-Launch Items

| Severity | Type | File / Area | Note |
| :--- | :--- | :--- | :--- |
| **High (Ops)** | **Pre-Deploy Blocker** | `lib/enrollments/mongoRepository.ts` & Mongoose models | Run the one-time index-sync command against MongoDB Atlas before opening traffic (see Section 5C). |
| **Medium (Ops)** | **Pre-Deploy Check** | `package.json` (`npm audit --omit=dev`) | Offline sandbox could not reach `registry.npmjs.org`; run `npm audit --omit=dev` locally with internet access before deploying. |
| **Low** | Post-Launch | `app/api/admin/enrollments/**` & 4 Phase-3 `[id]` routes | `rateLimit()` or `hasValidOrigin()` runs before `requireAdmin()` (fail-closed `403`/`429`, no auth bypass). |
| **Low** | Post-Launch | `app/api/enrollments/[id]/consent-status/route.ts` | Returns `400` instead of `401` on `INVALID_TOKEN`. |
| **Low** | Post-Launch | `lib/enrollments/mongoRepository.ts` (L18) | `toObjectId()` uses `mongoose.Types.ObjectId.isValid(id)` instead of `/^[a-f0-9]{24}$/i`. |
| **Low** | Post-Launch | `app/about/page.tsx` (L95, L119) | Two `dangerouslySetInnerHTML` calls render purely hardcoded static SVG icon strings (zero user input). |
| **Low** | Post-Launch | `lib/enrollments/ratelimit.ts` | In-memory per-instance `Map`; acceptable for low-traffic launch behind Vercel proxy, swap to Redis/Upstash before scaling. Also cover SSR `/verify/[code]` and `/enroll/consent/[id]` at the edge. |
| **Low** | Post-Launch | `app/change-password/page.tsx` | Relies on `proxy.ts` for unauthenticated redirect (API enforces `401`). |
| **Low** | Post-Launch | `lib/enrollments/schemas.ts` | Add `.strict()` to `createEnrollmentSchema` / `guardianConsentSubmissionSchema` for parity with Phases 1–6. |

---

## 5. Final Pre-Deploy Checklist (`https://hope.asianfertilityfoundation.org`)

### A. Vercel Environment Variables (Production)
- `MONGODB_URI` — Atlas SRV URI (`mongodb+srv://...`, TLS enforced, least-privilege `readWrite` user on only the HOPE DB).
- `SESSION_SECRET` — Fresh 64-byte CSPRNG secret (`node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`).
- `APP_BASE_URL` — `https://hope.asianfertilityfoundation.org` (no trailing slash).
- `EXPOSE_MOCK_CONSENT_LINK` — **Unset** (or `false`).

### B. MongoDB Atlas Hardening
- Replica set **MongoDB ≥ 6.0** (required for `$in` in `partialFilterExpression` and `session.withTransaction()`).
- Enforce TLS 1.2+, least-privilege DB user, and continuous/scheduled backups.

### C. One-Time Index Sync Command (Before Go-Live)
```powershell
npx tsx -e "import { connectMongo } from './lib/db/mongoose'; import { getMongoEnrollmentRepository } from './lib/enrollments/mongoRepository'; import { UserModel } from './lib/auth/userModel'; import { BatchModel } from './lib/batches/model'; import { ClassScheduleModel } from './lib/schedules/model'; import { NoticeModel } from './lib/notices/model'; import { AttendanceModel } from './lib/attendance/model'; import { CertificateModel } from './lib/certificates/model'; (async()=>{ await connectMongo(); await getMongoEnrollmentRepository().ensureIndexes(); await Promise.all([UserModel.syncIndexes(), BatchModel.syncIndexes(), ClassScheduleModel.syncIndexes(), NoticeModel.syncIndexes(), AttendanceModel.syncIndexes(), CertificateModel.syncIndexes()]); console.log('INDEXES_SYNCED'); process.exit(0); })();"
```

### D. 5 Post-Deploy Live Smoke Checks
```powershell
curl.exe -i https://hope.asianfertilityfoundation.org/api/admin/enrollments
curl.exe -i https://hope.asianfertilityfoundation.org/api/student/dashboard
curl.exe -I https://hope.asianfertilityfoundation.org/admin/enrollments
curl.exe -i https://hope.asianfertilityfoundation.org/api/certificates/verify/bad-code
curl.exe -i https://hope.asianfertilityfoundation.org/api/hello
# Also verify https://hope.asianfertilityfoundation.org/robots.txt serves the disallow rules.
```
