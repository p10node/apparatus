import type { Locale } from '../locales.ts';
import { en, type Messages } from './en.ts';
import { vi } from './vi.ts';

/** Chữ giao diện của mọi ngôn ngữ. Nhỏ, nạp ngay. */
export const MESSAGES: Record<Locale, Messages> = { en, vi };
export type { Messages };
