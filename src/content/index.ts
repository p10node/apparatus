/**
 * The single entry point to the per-language text.
 *
 *   NAMES      loaded up front, every language: apparatus names, aliases, port labels, setup names, connection type names.
 *              Small (a few tens of kB) and needed for cross-language search and for secondary names (international terms).
 *   loadProse  loaded on demand, one language at a time (one chunk per language): descriptions, how to use, setups, safety.
 *              Adding a language does not make the first load heavier for readers of the other languages.
 */
import type { Locale } from '../i18n/locales.ts';
import type { Names, Prose } from './types.ts';
import { names as en } from './en/names.ts';
import { names as vi } from './vi/names.ts';

export const NAMES: Record<Locale, Names> = { en, vi };

const LOADERS: Record<Locale, () => Promise<Prose>> = {
  en: () => import('./en/prose.ts').then((m) => m.prose),
  vi: () => import('./vi/prose.ts').then((m) => m.prose),
};

/**
 * A promise read by React's `use()`. Once it settles, status / value are attached the way React expects, so that the next render
 * reads it synchronously, without suspending again and without flashing the loading screen when switching between loaded languages.
 */
type Tracked<T> = Promise<T> & { status?: 'pending' | 'fulfilled' | 'rejected'; value?: T; reason?: unknown };

const cache = new Map<Locale, Tracked<Prose>>();

export function loadProse(locale: Locale): Promise<Prose> {
  let p = cache.get(locale);
  if (!p) {
    const tracked: Tracked<Prose> = LOADERS[locale]();
    tracked.status = 'pending';
    tracked.then(
      (value) => {
        tracked.status = 'fulfilled';
        tracked.value = value;
      },
      (reason) => {
        tracked.status = 'rejected';
        tracked.reason = reason;
        // Network error: let the next call try again.
        cache.delete(locale);
      },
    );
    cache.set(locale, tracked);
    p = tracked;
  }
  return p;
}

/** The prose already loaded (if any), without waiting. */
export function proseIfLoaded(locale: Locale): Prose | undefined {
  const p = cache.get(locale);
  return p?.status === 'fulfilled' ? p.value : undefined;
}
