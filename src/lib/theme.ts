import { useCallback, useSyncExternalStore } from 'react';
import { THEME_COLOR, THEME_KEY } from '../boot.ts';

export type Theme = 'light' | 'dark';

/**
 * The source of truth is the data-theme attribute on <html>, set by the boot script (src/boot.ts) before the page paints.
 * Prerendering cannot know the reader's theme, so the server side assumes 'light';
 * useSyncExternalStore redraws the toggle after hydration if it is really 'dark', without an HTML mismatch.
 */
const EVENT = 'apparatus:theme';
const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const serverSnapshot = (): Theme => 'light';
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore(subscribe, read, serverSnapshot);
  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    // The colour the browser gives its own toolbar: the boot script created this tag for the theme the page opened in.
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[next]);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing: only the remembering is lost.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [theme, toggle];
}
