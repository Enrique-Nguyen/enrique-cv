import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const DATE_LOCALES = { vi: "vi-VN", en: "en-US", ja: "ja-JP" } as const;

// Định dạng ngày bài viết theo ngôn ngữ đang chọn. Cố định múi giờ Việt Nam
// để server (UTC) và trình duyệt render cùng một ngày, tránh hydration mismatch.
export function formatPostDate(
  dateString: string,
  language: keyof typeof DATE_LOCALES,
): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString(DATE_LOCALES[language], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
}
