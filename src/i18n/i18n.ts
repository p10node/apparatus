/**
 * The plain i18n object (no React): joins a language, its interface text, the names and the loaded prose.
 * Used in React through useI18n() (src/i18n/context.tsx) and directly in tests.
 */
import type { FamilyDef, FamilyId, SetupDef } from '../data/types.ts';
import { NAMES } from '../content/index.ts';
import type { Names, Prose } from '../content/types.ts';
import { familyView, setupView, type FamilyView, type SetupView } from '../content/views.ts';
import { LOCALE_INFO, localePath, type Locale } from './locales.ts';
import { MESSAGES, type Messages } from './messages/index.ts';

export interface I18n {
  locale: Locale;
  /** BCP 47 tag, for Intl and localeCompare. */
  tag: string;
  m: Messages;
  names: Names;
  prose: Prose;
  /** Name of an item of apparatus. */
  name(id: string): string;
  /** Secondary name of an item (the international term), if this language shows one. */
  alt(id: string): string | undefined;
  /** Label of one port of an item. */
  port(apparatusId: string, portId: string): string;
  setupName(id: string): string;
  setupAlt(id: string): string | undefined;
  familyName(id: FamilyId): string;
  familyAlt(id: FamilyId): string | undefined;
  /** Prefixes an internal path with the language. */
  path(to: string): string;
  setup(def: SetupDef): SetupView;
  family(def: FamilyDef): FamilyView;
  /** Lowercases by the rules of the language. */
  lower(s: string): string;
}

const made = new WeakMap<Prose, I18n>();

export function makeI18n(locale: Locale, prose: Prose): I18n {
  const hit = made.get(prose);
  if (hit) return hit;
  const info = LOCALE_INFO[locale];
  const names = NAMES[locale];
  const second = info.secondary ? NAMES[info.secondary] : undefined;
  const apparatus = names.apparatus as Record<string, Names['apparatus'][keyof Names['apparatus']] | undefined>;
  const apparatus2 = second?.apparatus as typeof apparatus | undefined;
  const i18n: I18n = {
    locale,
    tag: info.tag,
    m: MESSAGES[locale],
    names,
    prose,
    name: (id) => apparatus[id]?.name ?? id,
    alt: (id) => apparatus2?.[id]?.name,
    port: (id, portId) => apparatus[id]?.ports[portId] ?? portId,
    setupName: (id) => names.setups[id] ?? id,
    setupAlt: (id) => second?.setups[id],
    familyName: (id) => names.families[id] ?? id,
    familyAlt: (id) => second?.families[id],
    path: (to) => localePath(locale, to),
    setup: (def) => setupView(def, prose),
    family: (def) => familyView(def, prose),
    lower: (s) => s.toLocaleLowerCase(info.tag),
  };
  made.set(prose, i18n);
  return i18n;
}
