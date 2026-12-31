import { useCallback, useSyncExternalStore } from 'react';
import { THEME_KEY } from '../boot.ts';

export type Theme = 'light' | 'dark';

/**
 * Nguồn sự thật là thuộc tính data-theme trên <html>, do script khởi động (src/boot.ts) đặt trước khi trang vẽ.
 * Khi dựng sẵn trên máy chủ không biết giao diện của người xem, nên phía máy chủ coi là 'light';
 * useSyncExternalStore tự vẽ lại nút chuyển sau khi hydrate nếu thực tế là 'dark', không lệch HTML.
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
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Chế độ riêng tư: chỉ mất việc ghi nhớ.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [theme, toggle];
}
