# HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার

এই ফাইলে প্রজেক্টের প্রতিটি ফেজ সম্পন্ন হওয়ার পর আপডেট করা হবে।  
**মোট ফেজ:** ৭টি (Phase 0 – Phase 6)  
**সর্বশেষ আপডেট:** ৩০ ডিসেম্বর ২০২৬

## সামগ্রিক অগ্রগতি

| ফেজ | নাম | স্ট্যাটাস |
| :--- | :--- | :---: |
| **Phase 0** | এনরলমেন্ট ফর্ম, ভ্যালিডেশন, সিকিউরিটি ও MongoDB মাইগ্রেশন | ✅ সম্পন্ন |
| **Phase 1** | Authentication, Sessions, RBAC ও প্রথম লগইনে পাসওয়ার্ড পরিবর্তন | ✅ সম্পন্ন |
| **Phase 2** | Admin Enrollment Queue, Atomic Approval ও Student Account Provisioning | ✅ সম্পন্ন |
| **Phase 3** | Batches, Class Schedules ও Notices (Admin CRUD) | ✅ সম্পন্ন |
| **Phase 4** | Manual Attendance ও Progress Tracking Engine | ✅ সম্পন্ন |
| **Phase 5** | Student Dashboard ও Profile (batch-scoped) | ✅ সম্পন্ন |
| **Phase 6** | Certificate Issuance ও Public Verification | ✅ সম্পন্ন |

> **মোট প্রগ্রেস:** ৭ / ৭ ফেজ সম্পন্ন (**১০০%**)

---

## সম্পন্ন ফেজসমূহ

### ✅ Phase 0 — এনরলমেন্ট সিকিউরিটি হার্ডেনিং ও MongoDB মাইগ্রেশন
- **স্কিমা ও সিকিউরিটি:** এনরলমেন্ট ফর্ম, Zod ভ্যালিডেশন, `whatsappOtp.verified` সার্ভার-ওনড রাখা, টোকেন-গেটেড কনসেন্ট স্ট্যাটাস/সাবমিশন, অ্যাটমিক কনসেন্ট স্টেট ট্রানজিশন, `APP_BASE_URL` allowlist, রেট লিমিটার (`lib/enrollments/ratelimit.ts`) এবং PII রিড্যাকশন (`lib/enrollments/redaction.ts`)।
- **MongoDB সংযোগ ও রিপোজিটরি:** শেয়ার্ড Mongoose কানেকশনের ওপর `lib/enrollments/mongoRepository.ts` এবং ইনডেক্স স্পেসিফিকেশন (`lib/enrollments/indexes.ts`)।

### ✅ Phase 1 — Authentication, Sessions, RBAC ও First-Login Password Change
- **ডেটাবেস ও মডেল:**
  - `lib/db/mongoose.ts`: ক্যাশড Mongoose কানেকশন (`connectMongo()`), পুলিং এবং `MONGODB_URI` চেক।
  - `lib/auth/userModel.ts`: `users` কালেকশন (`ADMIN` / `STUDENT` রোল, `passwordHash` এ `select: false`, `mustChangePassword`, `isActive` soft-delete, `enrollmentId` unique partial index, `batchId`, `lastLoginAt`, `passwordChangedAt`)।
- **সিকিউরিটি ও হেল্পার:**
  - `lib/auth/password.ts`: Node.js built-in `scrypt` + `timingSafeEqual` পাসওয়ার্ড হ্যাশিং ও যাচাই।
  - `lib/auth/session.ts`: HMAC-SHA256 সাইনড `HttpOnly` কুকি (`hope_session`), `Cache-Control: no-store`, `Referrer-Policy: no-referrer` এবং `getSessionUser()` DB ভেরিফিকেশন।
  - `lib/auth/schemas.ts`: লগইন ও পাসওয়ার্ড পরিবর্তনের Zod স্কিমা।
- **API রুটসমূহ:**
  - `POST /api/auth/login` (রেট লিমিটসহ)
  - `POST /api/auth/logout`
  - `GET /api/auth/session`
  - `POST /api/auth/change-password`
- **রাউট গার্ড ও UI:**
  - `proxy.ts` (Next.js 16): `/admin/*`, `/dashboard/*`, `/change-password` প্রোটেকশন এবং প্রথম লগইনে পাসওয়ার্ড পরিবর্তন বাধ্যতামূলক করা।
  - `/login` ও `/change-password` পেজ এবং `scripts/seed-admin.ts` অ্যাডমিন সিড স্ক্রিপ্ট।

### ✅ Phase 2 — Admin Enrollment Queue, Atomic Approval ও Student Provisioning
- **স্কিমা ও টাইপ আপডেট:**
  - `lib/enrollments/types.ts`: `EnrollmentStatus`-এ `"APPROVED"` এবং `EnrollmentDocument`-এ `linkedUserId` যুক্ত করা হয়েছে।
  - `lib/auth/userModel.ts`: `enrollmentId` ইনডেক্সকে unique partial index (`$type: "objectId"`) করা হয়েছে যাতে একটি এনরলমেন্টে একাধিক স্টুডেন্ট অ্যাকাউন্ট তৈরি না হয়।
- **সার্ভিস লেয়ার:**
  - `lib/admin/enrollments.ts`: `requireAdmin()`, লিস্ট/ফিল্টার/সার্চ/পেজিনেশন (strict projection), অ্যাডমিন-অনলি ডিটেইল ভিউ (safeguarding নোটসহ, `consentTokenHash` বাদে), অ্যাটমিক `findOneAndUpdate` অ্যাপ্রুভাল + স্টুডেন্ট অ্যাকাউন্ট প্রভিশনিং (ডাবল-অ্যাপ্রুভ প্রতিরোধ ও রোলব্যাকসহ), `WITHDRAWN` / `REVIEW_REQUIRED` আপডেট এবং soft-deactivation (`isActive: false`)।
- **অ্যাডমিন API রুটসমূহ (`ADMIN` RBAC বাধ্যতামূলক):**
  - `GET /api/admin/enrollments`
  - `GET /api/admin/enrollments/[id]`
  - `PATCH /api/admin/enrollments/[id]`
  - `POST /api/admin/enrollments/[id]/approve` (এককালীন Copy Credentials ও WhatsApp/Email মেসেজ টেমপ্লেট)
  - `POST /api/admin/enrollments/[id]/deactivate`
- **অ্যাডমিন UI:**
  - `app/admin/page.tsx` ও `app/admin/enrollments/page.tsx`
  - `components/admin/AdminEnrollmentsClient.tsx`: স্ট্যাটাস ফিল্টার, সার্চ, পেজিনেশন, রিভিউ মডাল, ৫টি গার্ডিয়ান কনসেন্ট টাইমস্ট্যাম্প, অডিট ট্রেইল, Approve & Provision, এবং One-Time Copy Credentials মডাল।
- **ভেরিফিকেশন:** `node node_modules/typescript/bin/tsc --noEmit` পাস (০ এরর)।

---

## ব্লুপ্রিন্ট বনাম বাস্তব কোডের সামঞ্জস্য নোট

`HOPE_BACKEND_BLUEPRINT.md`-এর কিছু নাম/কনভেনশন বাস্তব কোডবেসে নিচের মতো করে ব্যবহৃত হচ্ছে:
- `lib/db/mongodb.ts` → `lib/db/mongoose.ts`
- `/api/auth/me` → `/api/auth/session`
- `middleware.ts` → `proxy.ts` (Next.js 16)
- `emailOrUsername` → `email`
- `REJECTED` → `REVIEW_REQUIRED` / `WITHDRAWN` / `LINK_EXPIRED`

## প্রি-ফেজ-৩ সিকিউরিটি ফিক্স ও অনুমোদিত নিয়মাবলী

### প্রি-ফেজ-৩ সিকিউরিটি ফিক্স (সম্পন্ন)
- `components/auth/LoginForm.tsx`: `next` রিডাইরেক্টে প্রোটোকল-রিলেটিভ (`//`, `\\`) বা নন-রিলেটিভ স্কিম ব্লক করে কেবল নিরাপদ রিলেটিভ পাথ অনুমোদন করা হয়েছে।
- `app/admin/page.tsx` ও `app/admin/enrollments/page.tsx`: `proxy.ts`-এর পাশাপাশি সার্ভার-সাইডেও `mustChangePassword` চেক যোগ করা হয়েছে (ডিফেন্স-ইন-ডেপথ)।
- `lib/admin/enrollments.ts`: `hasValidOrigin()`-এ মিউটেটিং রিকোয়েস্টের (`POST`/`PUT`/`PATCH`/`DELETE`) ক্ষেত্রে `Origin` হেডার অনুপস্থিত থাকলে তা প্রত্যাখ্যান (`403 INVALID_ORIGIN`) করা হয়েছে।

### ✅ Phase 3 — Batches, Class Schedules ও Notices (Admin CRUD)
- **মডেল, ভ্যালিডেশন ও সার্ভিস লেয়ার:**
  - `lib/batches/model.ts` ও `lib/batches/service.ts`: `code` (uppercase, unique), `maxCapacity` (সর্বোচ্চ ১৫), `studentCount` অ্যাটমিক কাউন্টার (`studentIds[]` অ্যারে ছাড়াই `users.batchId`-কে সোর্স অব ট্রুথ রেখে), `$expr` + `$inc` অ্যাটমিক সিট রিজার্ভেশন ও রোলব্যাক, `maxCapacity < studentCount` ব্লক, soft-archive (`status: "ARCHIVED"`), এবং স্ট্রিক্ট স্টুডেন্ট রোস্টার/পিকার প্রজেকশন (কোনো `passwordHash`, গার্ডিয়ান PII বা সেফগার্ডিং নোট নেই)।
  - `lib/admin/enrollments.ts`: স্টুডেন্ট `WITHDRAWN` বা soft-deactivate হলে `releaseStudentBatchSeat()` কল করে `users.batchId` ক্লিয়ার এবং `batches.studentCount` অ্যাটমিকভাবে ডিক্রিমেন্ট করা হচ্ছে।
  - `lib/schedules/model.ts` ও `lib/schedules/service.ts`: `ONLINE` ক্লাসের জন্য `https:` + Zoom/Google Meet allowlist যাচাই, `PRACTICAL`/`CAMP`-এ `venue` বাধ্যতামূলক, `ONLINE` (১–১২) ও `PRACTICAL` (১–৪), বাতিল-নয় (`SCHEDULED` / `COMPLETED`) `ONLINE` ক্লাসের ওপর আংশিক ইউনিক ইনডেক্স, soft-cancel (`status: "CANCELLED"`), এবং কখনোই `meetingPasscode` লগ না করা।
  - `lib/notices/model.ts` ও `lib/notices/service.ts`: প্লেইন-টেক্সট `body`, `ALL_STUDENTS` / `BATCH` স্কোপ-ব্যাচ সামঞ্জস্য, পাবলিশ/আনপাবলিশ, এবং কেবল soft-archive (`isArchived: true`)।
- **অ্যাডমিন API রুটসমূহ (`requireAdmin()`, `hasValidOrigin()`, `rateLimit()`, `AUTH_SECURITY_HEADERS`):**
  - `GET/POST /api/admin/batches`
  - `GET/PATCH /api/admin/batches/[id]`
  - `POST /api/admin/batches/[id]/students`
  - `DELETE /api/admin/batches/[id]/students/[studentId]`
  - `GET /api/admin/students`
  - `GET/POST /api/admin/schedules`
  - `PATCH /api/admin/schedules/[id]`
  - `GET/POST /api/admin/notices`
  - `PATCH /api/admin/notices/[id]`
- **অ্যাডমিন নেভিগেশন ও UI পেজ:**
  - `components/admin/AdminNav.tsx` (Enrollments / Batches / Schedules / Notices ট্যাব) এবং `app/admin/enrollments/page.tsx`-এ যুক্ত করা হয়েছে।
  - `app/admin/batches/page.tsx` + `components/admin/AdminBatchesClient.tsx`
  - `app/admin/schedules/page.tsx` + `components/admin/AdminSchedulesClient.tsx` (পাসকোড শো/হাইড ও কপি বাটনসহ)
  - `app/admin/notices/page.tsx` + `components/admin/AdminNoticesClient.tsx`
- **ভেরিফিকেশন:** `tsc --noEmit` (০ এরর), Phase 3 `assert`-ভিত্তিক সেল্ফ-চেক (`ALL_PHASE_3_CHECKS_PASSED`), এবং `next build --webpack` পাস (exit 0)।

### ✅ Phase 4 — Manual Attendance ও Progress Tracking Engine
- **মডেল, প্রগ্রেস ইঞ্জিন ও সার্ভিস লেয়ার:**
  - `lib/attendance/model.ts`: `attendance` কালেকশন (`batchId`, `scheduleId`, `studentUserId`, `status: PRESENT | ABSENT | LATE | EXCUSED`, প্লেইন-টেক্সট `remarks` max 200, `markedByAdminId`, `markedAt`), `{ scheduleId: 1, studentUserId: 1 }` unique ইনডেক্স, `{ batchId: 1, studentUserId: 1 }`, `{ scheduleId: 1, status: 1 }`, কোনো হার্ড-ডিলিট নেই।
  - `lib/attendance/progress.ts`: ডাইনামিক প্রগ্রেস ক্যালকুলেশন (`calculateStudentProgress`, `safePercent` zero-division safe), টাইপভিত্তিক (`ONLINE`, `PRACTICAL`, `CAMP`) ও সামগ্রিক হিসাব, `attendanceEligible` থ্রেশহোল্ড (Online ≥ 10, Practical ≥ 4, Camp ≥ 1); `Final Quiz (≥ 60%)` ও স্কিল-চেক আলাদা ফেজে থাকায় `certificateEligible: false` ও `quizPending: true` রাখা হয়েছে।
  - `lib/attendance/service.ts`: `bulkMarkAttendanceSchema` (`.strict()`, ১–১৫ শিক্ষার্থী, ডুপ্লিকেট ID রিজেকশন), আইডেমপোটেন্ট `bulkWrite` আপসার্ট (`CANCELLED` সেশনে `409 SCHEDULE_CANCELLED`, ক্রস-ব্যাচ/অ্যাডমিন/ইনঅ্যাক্টিভ ইউজারে `400 INVALID_STUDENTS`), এবং স্ট্রিক্ট স্টুডেন্ট DTO প্রজেকশন (`{ id, fullName, email, batchId, isActive }`)।
- **অ্যাডমিন API রুটসমূহ (`requireAdmin()`, `rateLimit()`, `hasValidOrigin()`, `AUTH_SECURITY_HEADERS`):**
  - `GET/POST /api/admin/attendance`
  - `GET /api/admin/progress?batchId=<id>`
  - `GET /api/admin/progress/[studentId]`
- **অ্যাডমিন নেভিগেশন ও UI পেজ:**
  - `components/admin/AdminNav.tsx`: `Attendance` ও `Progress` ট্যাব যুক্ত করা হয়েছে।
  - `app/admin/attendance/page.tsx` + `components/admin/AdminAttendanceClient.tsx` (ব্যাচ → সেশন সিলেক্টর, `PRESENT/ABSENT/LATE/EXCUSED`, রিমার্কস, `Mark All Present`, সেভ)।
  - `app/admin/progress/page.tsx` + `components/admin/AdminProgressClient.tsx` (সামারি কার্ড, পার-স্টুডেন্ট টেবিল, সেশনভিত্তিক ইতিহাস মডাল)।
  - সব তারিখ `DD/MM/YYYY` ফরম্যাটে এবং API এরর `formatApiError()` দিয়ে দেখানো হচ্ছে।

### ✅ Phase 5 — Student Dashboard ও Profile (Batch-Scoped, Zero-IDOR)
- **অথ গার্ড ও সিকিউরিটি হেডার:**
  - `lib/student/auth.ts`: `requireStudent()` গার্ড (`401 UNAUTHORIZED`, `403 PASSWORD_CHANGE_REQUIRED`, `403 FORBIDDEN`) — প্রতিটি কুয়েরি কেবল DB-যাচাইকৃত সেশন `user.id` ও `user.batchId` ব্যবহার করে।
  - `next.config.ts`: `/dashboard/:path*` ও `/api/student/:path*`-এ `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, এবং `Cache-Control: no-store` যুক্ত করা হয়েছে।
- **সার্ভিস লেয়ার (`lib/student/service.ts`):**
  - `getStudentProfile()`: রিড-অনলি অ্যাকাউন্ট তথ্য, ব্যাচ সারাংশ (`studentCount` বা সহপাঠীর তালিকা ছাড়া) এবং সংবেদনশীল ডেটা বাদে এনরলমেন্ট স্ট্যাটাস।
  - `getStudentSchedules()`: ব্যাচ-স্কোপড শিডিউল, `isAllowedMeetingUrl()` পুনঃযাচাই এবং `CANCELLED` সেশনে `meetingUrl` ও `meetingPasscode` স্ট্রিপ (`null`)।
  - `getStudentNotices()`: `isPublished: true`, `isArchived: false`, আন-অ্যাসাইনড স্টুডেন্টের জন্য কেবল `ALL_STUDENTS`, এবং অ্যাসাইনড স্টুডেন্টের জন্য `ALL_STUDENTS` অথবা নিজস্ব `batchId` (বাউন্ডেড পেজিনেশন ও `IMPORTANT` ফার্স্ট)।
  - `getStudentProgress()`: `calculateStudentProgress()` পুনর্ব্যবহার করে কেবল নিজস্ব উপস্থিতি ও `0%` সেফ ফলব্যাক।
  - `getStudentDashboardOverview()`: `Promise.all` দিয়ে একসাথে ওভারভিউ ডেটা ফেচ।
- **স্টুডেন্ট API রুটসমূহ (`requireStudent()` → `rateLimit()` → `AUTH_SECURITY_HEADERS`):**
  - `GET /api/student/dashboard`, `/api/student/schedules`, `/api/student/notices`, `/api/student/progress`, `/api/student/profile`।
- **মোবাইল-ফার্স্ট স্টুডেন্ট UI (`/dashboard/**`):**
  - `components/student/StudentNav.tsx` (Overview, Schedules, Progress, Notices, Profile ও Logout বাটন)।
  - `app/dashboard/page.tsx` + `StudentDashboardClient.tsx`
  - `app/dashboard/schedules/page.tsx` + `StudentSchedulesClient.tsx` (Upcoming বনাম Past/Cancelled, allowlist চেক, masked passcode Show/Hide ও Copy)
  - `app/dashboard/progress/page.tsx` + `StudentProgressClient.tsx`
  - `app/dashboard/notices/page.tsx` + `StudentNoticesClient.tsx`
  - `app/dashboard/profile/page.tsx` + `StudentProfileClient.tsx` (রিড-অনলি + `/change-password` লিংক)

### ✅ Phase 6 — Certificate Issuance ও Public Verification (Branch: `feat/phase-6-certificates`)
- **মডেল ও সার্ভিস (`lib/certificates/`):**
  - `lib/certificates/model.ts`: `certificates` কালেকশন (`certificateCode`, `studentUserId`, `batchId`, `recipientName`, `batchCode`, `batchName`, `programTitle`, `attendancePercentSnapshot`, `finalQuizScoreSnapshot`, `status: ISSUED | REVOKED`, `issuedAt`, `issuedByAdminId`, `revokedAt`, `revokedByAdminId`, `revokedReason`), `{ certificateCode: 1 }` unique ইনডেক্স, `{ studentUserId: 1, batchId: 1 }` আংশিক unique ইনডেক্স (`status: "ISSUED"`), `{ batchId: 1, status: 1 }` ইনডেক্স; কোনো হার্ড-ডিলিট নেই।
  - `lib/certificates/service.ts`: `crypto.randomBytes(6)` কোড জেনারেটর (`HOPE-YYYY-XXXXXXXXXXXX`), `session.withTransaction()`-ভিত্তিক `issueCertificate()` (ব্লুপ্রিন্ট যোগ্যতা: Online ≥ 10, Practical ≥ 4, Camp ≥ 1 ও Final Quiz ≥ 60%), সফট-রিভোক `revokeCertificate()`, `listAdminCertificates()`, `getStudentCertificates()`, এবং নন-PII `verifyCertificateByCode()`।
- **সিকিউরিটি হেডার (`next.config.ts`):** `/api/certificates/:path*` ও `/verify/:path*`-এ `nosniff`, `DENY`, `no-referrer`, `no-store` যুক্ত করা হয়েছে।
- **API রুটসমূহ:**
  - `GET/POST /api/admin/certificates` (`requireAdmin()` → `hasValidOrigin()` → `rateLimit()`)
  - `POST /api/admin/certificates/[id]/revoke`
  - `GET /api/student/certificates` (`requireStudent()` → `rateLimit()`, কেবল নিজস্ব সার্টিফিকেট)
  - `GET /api/certificates/verify/[code]` (IP রেট লিমিট, ফরম্যাট যাচাই, সর্বনিম্ন নন-PII DTO)
- **UI পেজ ও নেভিগেশন:**
  - `components/admin/AdminNav.tsx` (+ `Certificates`), `app/admin/certificates/page.tsx` + `components/admin/AdminCertificatesClient.tsx`
  - `components/student/StudentNav.tsx` (+ `Certificates`), `app/dashboard/certificates/page.tsx` + `components/student/StudentCertificatesClient.tsx` (প্রিন্ট-ফ্রেন্ডলি ভিউ, `window.print()`)
  - `app/verify/page.tsx` ও `app/verify/[code]/page.tsx` (`robots: { index: false, follow: false }`) + `components/certificates/CertificateVerifyClient.tsx`

- **ভেরিফিকেশন ও বর্তমান অবস্থা:**
  - `tsc --noEmit` (০ এরর), `phase6-check.mjs` (`ALL_PHASE_6_ASSERT_CHECKS_PASSED`), এবং `next build --webpack` পাস (৪৫/৪৫ রুট)।
  - Phase 6 টেস্ট শেষ করা হয়েছে।
  - `feat/phase-6-certificates` ব্রাঞ্চ মার্জ সম্পন্ন হয়েছে।
  - ওয়েবসাইট স্পিড ও সাইজ অপ্টিমাইজেশন সম্পন্ন হয়েছে।

### পরবর্তী করণীয়
- সব ফেজ (Phase 0 – Phase 6) ও অপ্টিমাইজেশন সম্পন্ন — প্রোডাকশন ডিপ্লয়মেন্টের জন্য প্রস্তুত।
