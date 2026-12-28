/**
 * ফাইল: components/admin/dateFormat.ts
 * বিবরণ: ড্যাশবোর্ডের সব তারিখ DD/MM/YYYY ফরম্যাটে দেখানো ও API-এর জন্য ISO কনভার্সন হেল্পার।
 */

/** YYYY-MM-DD বা ISO স্ট্রিংকে DD/MM/YYYY ফরম্যাটে রূপান্তর করে */
export function formatDateDDMMYYYY(value?: string | null): string {
  if (!value) return "—";
  const isoMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/** ISO স্ট্রিংকে DD/MM/YYYY, HH:mm (২৪ ঘণ্টা) ফরম্যাটে রূপান্তর করে */
export function formatDateTimeDDMMYYYY(value?: string | null): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy}, ${hh}:${min}`;
}

/** DD/MM/YYYY স্ট্রিংকে YYYY-MM-DD ফরম্যাটে রূপান্তর করে (ইনভ্যালিড হলে null) */
export function dmyToIsoDate(raw: string): string | null {
  const match = raw.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== month - 1 ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return `${match[3]}-${match[2]}-${match[1]}`;
}
