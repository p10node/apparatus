/**
 * The list of languages and the URL convention.
 *
 * The language is in the URL, so every shareable link opens in the language its sender was reading:
 *   - the default language (English) has no prefix:  /apparatus/beaker/
 *   - every other language has one:                  /vi/apparatus/beaker/
 * The reader's choice is remembered, but only used when they open the bare home page (see src/boot.ts).
 *
 * To add a language: add its code to LOCALES and LOCALE_INFO, add src/content/<code>/ and src/i18n/messages/<code>.ts,
 * and register them in src/content/index.ts and src/i18n/messages/index.ts. tests/unit/i18n.test.ts reports what is missing.
 */

export const LOCALES = ['en', 'vi'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleInfo {
  /** The name of the language in the language itself, shown in the selector. */
  autonym: string;
  /** BCP 47 tag, for <html lang> and Intl. */
  tag: string;
  /** Language and territory the way Open Graph writes them (og:locale). */
  og: string;
  /** Language of the secondary name shown under the main name (the international term), if any. */
  secondary?: Locale;
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  en: { autonym: 'English', tag: 'en', og: 'en_US' },
  vi: { autonym: 'Tiếng Việt', tag: 'vi', og: 'vi_VN', secondary: 'en' },
};

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/**
 * Splits the language prefix off a path.
 *   '/vi/apparatus/x' → { locale: 'vi', rest: '/apparatus/x', explicit: true }
 *   '/apparatus/x'    → { locale: 'en', rest: '/apparatus/x', explicit: false }
 */
export function splitLocale(pathname: string): { locale: Locale; rest: string; explicit: boolean } {
  const m = /^\/([a-z]{2}(?:-[A-Za-z]{2,4})?)(?=\/|$)(.*)$/.exec(pathname);
  if (m && isLocale(m[1])) return { locale: m[1], rest: m[2] || '/', explicit: true };
  return { locale: DEFAULT_LOCALE, rest: pathname || '/', explicit: false };
}

/** Adds the trailing /: the URL of every page ends in /, matching the prerendered file <path>/index.html. */
export const withSlash = (pathname: string) => (pathname.endsWith('/') ? pathname : `${pathname}/`);

/**
 * Prefixes an internal path (possibly with ?query, #hash) with the language and normalizes the trailing /.
 *   localePath('en', '/apparatus/x')     → '/apparatus/x/'
 *   localePath('vi', '/apparatus?c=gas') → '/vi/apparatus/?c=gas'
 */
export function localePath(locale: Locale, path: string): string {
  const cut = path.search(/[?#]/);
  const pathname = withSlash(cut < 0 ? path || '/' : path.slice(0, cut) || '/');
  const tail = cut < 0 ? '' : path.slice(cut);
  return (locale === DEFAULT_LOCALE ? pathname : `/${locale}${pathname}`) + tail;
}

/**
 * The address of a file written once per language at build time (llms.txt, the Markdown version of a page): the language
 * prefix, but no trailing / added.
 *   localeFile('en', '/llms.txt') → '/llms.txt'
 *   localeFile('vi', '/llms.txt') → '/vi/llms.txt'
 */
export const localeFile = (locale: Locale, file: string) => (locale === DEFAULT_LOCALE ? file : `/${locale}${file}`);

export const LOCALE_PREF_KEY = 'apparatus-locale';

export function saveLocalePref(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_PREF_KEY, locale);
  } catch {
    // Private browsing: only the remembering is lost.
  }
}
