/**
 * Điểm truy cập duy nhất tới văn bản theo ngôn ngữ.
 *
 *   NAMES      nạp ngay, mọi ngôn ngữ: tên dụng cụ, tên khác, nhãn cổng, tên bộ lắp, tên kiểu nối.
 *              Nhỏ (vài chục KB) và cần cho tìm kiếm chéo ngôn ngữ, tên phụ (thuật ngữ quốc tế).
 *   loadProse  nạp khi cần, từng ngôn ngữ một (một chunk riêng mỗi ngôn ngữ): mô tả, cách dùng, bộ lắp, an toàn.
 *              Thêm ngôn ngữ không làm nặng thêm lần tải đầu của người dùng ngôn ngữ khác.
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
 * Promise được React `use()` đọc. Khi đã xong, gắn status/value theo quy ước của React để lần render sau
 * đọc đồng bộ, không treo (suspend) lại và không chớp màn hình chờ khi đổi qua lại giữa các ngôn ngữ đã nạp.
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
        // Lỗi mạng: cho phép thử lại ở lần gọi sau.
        cache.delete(locale);
      },
    );
    cache.set(locale, tracked);
    p = tracked;
  }
  return p;
}

/** Văn bản đã nạp xong (nếu có), không chờ. */
export function proseIfLoaded(locale: Locale): Prose | undefined {
  const p = cache.get(locale);
  return p?.status === 'fulfilled' ? p.value : undefined;
}
