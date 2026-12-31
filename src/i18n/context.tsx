import { createContext, use, useLayoutEffect, type ReactNode } from 'react';
import { loadProse } from '../content/index.ts';
import { makeI18n, type I18n } from './i18n.ts';
import { LOCALE_INFO, type Locale } from './locales.ts';

const I18nContext = createContext<I18n | null>(null);

/**
 * Cấp ngôn ngữ cho cây con. Treo (Suspense) cho tới khi văn bản của ngôn ngữ này nạp xong;
 * nạp rồi thì đọc đồng bộ (xem loadProse).
 */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const prose = use(loadProse(locale));
  const value = makeI18n(locale, prose);

  useLayoutEffect(() => {
    document.documentElement.lang = LOCALE_INFO[locale].tag;
  }, [locale]);

  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  const v = use(I18nContext);
  if (!v) throw new Error('useI18n() phải nằm trong <I18nProvider>');
  return v;
}
