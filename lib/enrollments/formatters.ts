/**
 * ফাইল: lib/enrollments/formatters.ts
 * বিবরণ: zod ছাড়া বিশুদ্ধ ফোন নর্মালাইজেশন, তারিখ পার্সিং ও বয়স গণনার হেল্পার ফাংশন,
 * যাতে ক্লায়েন্ট ফর্ম বান্ডেলে zod লোড না হয়।
 */

/**
 * বাংলাদেশি মোবাইল নম্বরকে ক্যানোনিক্যাল +8801XXXXXXXXX ফরম্যাটে রূপান্তর করে।
 * গ্রহণযোগ্য ফরম্যাট: 01[3-9]XXXXXXXX, 8801[3-9]XXXXXXXX, +8801[3-9]XXXXXXXX
 */
export function normalizeBangladeshiPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (/^01[3-9]\d{8}$/.test(digits)) {
    return `+88${digits}`;
  }
  if (/^8801[3-9]\d{8}$/.test(digits)) {
    return `+${digits}`;
  }
  return null;
}

/**
 * DDMMYYYY, DD/MM/YYYY, DD-MM-YYYY বা YYYY-MM-DD ফরম্যাটের তারিখ পার্স করে
 * নর্মালাইজড ISO তারিখ (YYYY-MM-DD) এবং UTC Date অবজেক্ট রিটার্ন করে।
 */
export function parseDateInput(raw: string): { iso: string; date: Date } | null {
  const trimmed = raw.trim();
  let day: number;
  let month: number;
  let year: number;

  const dmyMatch = trimmed.match(/^(\d{2})[\/\-]?(\d{2})[\/\-]?(\d{4})$/);
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (dmyMatch) {
    day = Number(dmyMatch[1]);
    month = Number(dmyMatch[2]);
    year = Number(dmyMatch[3]);
  } else if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else {
    return null;
  }

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900) {
    return null;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  const iso = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { iso, date };
}

/**
 * জন্মতারিখ (UTC Date) থেকে পূর্ণ বছর হিসেবে বয়স হিসাব করে।
 */
export function calculateAgeFromDob(birthDate: Date): number {
  const today = new Date();
  let age = today.getUTCFullYear() - birthDate.getUTCFullYear();
  const monthDiff = today.getUTCMonth() - birthDate.getUTCMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getUTCDate() < birthDate.getUTCDate())) {
    age--;
  }
  return age;
}
