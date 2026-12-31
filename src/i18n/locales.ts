/**
 * Danh sách ngôn ngữ và quy ước đường dẫn.
 *
 * Ngôn ngữ nằm trong URL, nên mọi liên kết chia sẻ được đều mở đúng ngôn ngữ người gửi đang xem:
 *   - ngôn ngữ mặc định (tiếng Anh) không có tiền tố:  /apparatus/beaker/
 *   - ngôn ngữ khác có tiền tố:                        /vi/apparatus/beaker/
 * Lựa chọn của người dùng được ghi nhớ, nhưng chỉ dùng khi họ mở trang chủ trần (xem src/boot.ts).
 *
 * Thêm một ngôn ngữ: thêm mã vào LOCALES và LOCALE_INFO, thêm src/content/<mã>/ và src/i18n/messages/<mã>.ts,
 * đăng ký ở src/content/index.ts và src/i18n/messages/index.ts. tests/unit/i18n.test.ts sẽ báo phần còn thiếu.
 */

export const LOCALES = ['en', 'vi'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleInfo {
  /** Tên ngôn ngữ viết bằng chính ngôn ngữ đó, hiện trong ô chọn. */
  autonym: string;
  /** Thẻ BCP 47 cho <html lang> và Intl. */
  tag: string;
  /** Ngôn ngữ của tên phụ hiện dưới tên chính (thuật ngữ quốc tế), nếu có. */
  secondary?: Locale;
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  en: { autonym: 'English', tag: 'en' },
  vi: { autonym: 'Tiếng Việt', tag: 'vi', secondary: 'en' },
};

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/**
 * Tách tiền tố ngôn ngữ khỏi đường dẫn.
 *   '/vi/apparatus/x' → { locale: 'vi', rest: '/apparatus/x', explicit: true }
 *   '/apparatus/x'    → { locale: 'en', rest: '/apparatus/x', explicit: false }
 */
export function splitLocale(pathname: string): { locale: Locale; rest: string; explicit: boolean } {
  const m = /^\/([a-z]{2}(?:-[A-Za-z]{2,4})?)(?=\/|$)(.*)$/.exec(pathname);
  if (m && isLocale(m[1])) return { locale: m[1], rest: m[2] || '/', explicit: true };
  return { locale: DEFAULT_LOCALE, rest: pathname || '/', explicit: false };
}

/** Thêm / ở cuối: mọi trang có URL kết thúc bằng /, khớp với tệp dựng sẵn <đường dẫn>/index.html. */
export const withSlash = (pathname: string) => (pathname.endsWith('/') ? pathname : `${pathname}/`);

/**
 * Gắn tiền tố ngôn ngữ vào một đường dẫn nội bộ (có thể kèm ?query, #hash) và chuẩn hóa / ở cuối.
 *   localePath('en', '/apparatus/x')     → '/apparatus/x/'
 *   localePath('vi', '/apparatus?c=gas') → '/vi/apparatus/?c=gas'
 */
export function localePath(locale: Locale, path: string): string {
  const cut = path.search(/[?#]/);
  const pathname = withSlash(cut < 0 ? path || '/' : path.slice(0, cut) || '/');
  const tail = cut < 0 ? '' : path.slice(cut);
  return (locale === DEFAULT_LOCALE ? pathname : `/${locale}${pathname}`) + tail;
}

export const LOCALE_PREF_KEY = 'apparatus-locale';

export function saveLocalePref(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_PREF_KEY, locale);
  } catch {
    // Chế độ riêng tư: chỉ mất việc ghi nhớ.
  }
}
