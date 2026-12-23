// تبدیل ارقام فارسی و عربی به انگلیسی
export function toEnglishDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

// ورودی: 09123456789 یا ۰۹۱۲۳۴۵۶۷۸۹ → خروجی: +989123456789
// اگر شماره معتبر نباشد null برمی‌گرداند.
export function normalizeIranPhone(input: string): string | null {
  const digits = toEnglishDigits(input).replace(/[\s\-()]/g, "");
  const match = digits.match(/^(?:\+98|0098|98|0)?(9\d{9})$/);
  return match ? `+98${match[1]}` : null;
}

// +989123456789 → 09123456789 (برای نمایش)
export function formatLocalPhone(e164: string | null | undefined): string {
  if (!e164) return "";
  const digits = e164.replace(/^\+/, "");
  return digits.startsWith("98") ? `0${digits.slice(2)}` : digits;
}
