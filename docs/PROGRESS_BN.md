# HOPE by AFF — ব্যাকেন্ড প্রগ্রেস ট্র্যাকার

এই ফাইলে প্রজেক্টের প্রতিটি ফেজ সম্পন্ন হওয়ার পর আপডেট করা হবে।  
**মোট ফেজ:** ৭টি (Phase 0 – Phase 6)  
**সর্বশেষ আপডেট:** ২৬ ডিসেম্বর ২০২৬

## সামগ্রিক অগ্রগতি

| ফেজ | নাম | স্ট্যাটাস |
| :--- | :--- | :---: |
| **Phase 0** | এনরলমেন্ট ফর্ম, ভ্যালিডেশন, সিকিউরিটি ও MongoDB মাইগ্রেশন | ✅ সম্পন্ন |
| **Phase 1** | Authentication, Sessions, RBAC ও প্রথম লগইনে পাসওয়ার্ড পরিবর্তন | ✅ সম্পন্ন |
| **Phase 2** | Admin Enrollment Queue, Atomic Approval ও Student Account Provisioning | ✅ সম্পন্ন |
| **Phase 3** | Batches, Class Schedules ও Notices (Admin CRUD) | ⏳ বাকি |
| **Phase 4** | Manual Attendance ও Progress Tracking Engine | ⏳ বাকি |
| **Phase 5** | Student Dashboard ও Profile (batch-scoped) | ⏳ বাকি |
| **Phase 6** | Certificate Issuance ও Public Verification | ⏳ বাকি |

> **মোট প্রগ্রেস:** ৩ / ৭ ফেজ সম্পন্ন (**~৪৩%**)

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

### পরবর্তী করণীয় (Phase 3) — অনুমোদিত নীতিমালা
- Batches (সর্বোচ্চ ১৫ জন শিক্ষার্থী), Class Schedules (Zoom/Meet লিংক ও পাসকোডসহ) এবং Notices এর Mongoose স্কিমা, Admin CRUD API ও UI তৈরি করা।
- **(a) উইথড্র / soft-deactivate করলে ব্যাচ সিট:** Phase 3-এ ব্যাচ অ্যাসাইনমেন্ট চালু হওয়ার পর কোনো স্টুডেন্টকে `WITHDRAWN` বা soft-deactivate করলে `users.batchId` ক্লিয়ার করে অ্যাটমিকভাবে `batches.studentCount` ডিক্রিমেন্ট করা হবে; তবে `enrollments`, কনসেন্ট রেকর্ড ও অডিট ইতিহাস অক্ষুণ্ণ থাকবে।
- **(b) শিডিউল ইউনিকনেস:** `(batchId, type, classNumber)` ইউনিক কনস্ট্রেইন্ট কেবল বাতিল-নয় (`status !== "CANCELLED"`) এমন `ONLINE` ক্লাসের ক্ষেত্রে প্রযোজ্য হবে (যাতে একই ব্যাচে ৫ জন করে একাধিক `PRACTICAL` গ্রুপ ও `CAMP` সেশন রাখা যায়)।
- **(c) নোটিশ আর্কিটেকচার:** নোটিশে কোনো হার্ড-ডিলিট থাকবে না; কেবল soft-archive (`isArchived: true`) ব্যবহার করা হবে।
