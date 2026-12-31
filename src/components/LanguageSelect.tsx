import { startTransition } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadProse } from '../content/index.ts';
import { useI18n } from '../i18n/context.tsx';
import { LOCALES, LOCALE_INFO, isLocale, localePath, saveLocalePref, splitLocale } from '../i18n/locales.ts';

/**
 * The language selector. Keeps the page and the filters in view; only the language prefix in the URL changes.
 * Loads the prose of the new language first and only then navigates, so that no loading screen flashes.
 */
export function LanguageSelect() {
  const { locale, m } = useI18n();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  const change = async (next: string) => {
    if (!isLocale(next) || next === locale) return;
    saveLocalePref(next);
    const { rest } = splitLocale(pathname);
    try {
      await loadProse(next);
    } catch {
      // Loading failed (offline): navigate anyway; the page shows the loading screen and tries again.
    }
    startTransition(() => navigate(`${localePath(next, rest)}${search}${hash}`));
  };

  return (
    <label className="lang" title={m.layout.language}>
      <span className="sr-only">{m.layout.language}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3,12 H21 M12,3 C9,6.5 9,17.5 12,21 M12,3 C15,6.5 15,17.5 12,21" />
      </svg>
      <span aria-hidden="true">{locale.toUpperCase()}</span>
      <select value={locale} onChange={(e) => void change(e.target.value)}>
        {LOCALES.map((l) => (
          <option key={l} value={l} lang={LOCALE_INFO[l].tag}>
            {LOCALE_INFO[l].autonym}
          </option>
        ))}
      </select>
    </label>
  );
}
