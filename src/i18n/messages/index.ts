import type { Locale } from '../locales.ts';
import { en, type Messages } from './en.ts';
import { vi } from './vi.ts';

/** The interface text of every language. Small, loaded up front. */
export const MESSAGES: Record<Locale, Messages> = { en, vi };
export type { Messages };
