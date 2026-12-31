import { APPARATUS_IDS, getApparatus } from '../data/apparatus/index.ts';
import { SETUPS } from '../data/setups/index.ts';
import { FAMILIES } from '../data/families.ts';
import { NAMES } from '../content/index.ts';
import { LOCALES } from '../i18n/locales.ts';
import type { I18n } from '../i18n/i18n.ts';
import { fold } from './text.ts';

export type HitType = 'apparatus' | 'setup' | 'family';

export interface Entry {
  type: HitType;
  id: string;
  title: string;
  sub: string;
  /** Plain path, without the language prefix. */
  href: string;
  /** Title with diacritics stripped. */
  t: string;
  /** Names in every other language, aliases in every language, the id. */
  a: string;
  /** The description (in the language being read). */
  body: string;
}

/** Names and aliases of an item in every language: typing "condenser" while reading Vietnamese still finds it. */
function apparatusTerms(id: string): string[] {
  const out: string[] = [];
  for (const l of LOCALES) {
    const e = (NAMES[l].apparatus as Record<string, { name: string; aliases?: string[] } | undefined>)[id];
    if (e) out.push(e.name, ...(e.aliases ?? []));
  }
  return out;
}

const indexes = new WeakMap<I18n, Entry[]>();

/** The search index of one language. Titles and descriptions are in the language being read; names in every language are searchable. */
export function searchIndex(t: I18n): Entry[] {
  const hit = indexes.get(t);
  if (hit) return hit;
  const { m, prose } = t;
  const sep = ' · ';
  const out: Entry[] = [];
  for (const id of APPARATUS_IDS) {
    const def = getApparatus(id)!;
    const title = t.name(id);
    const alt = t.alt(id);
    out.push({
      type: 'apparatus',
      id,
      title,
      sub: [alt, m.categories[def.category]].filter(Boolean).join(sep),
      href: `/apparatus/${id}`,
      t: fold(title),
      a: fold([...apparatusTerms(id), id.replaceAll('-', ' ')].join(' | ')),
      body: fold(prose.apparatus[id]?.summary ?? ''),
    });
  }
  for (const s of SETUPS) {
    const title = t.setupName(s.id);
    out.push({
      type: 'setup',
      id: s.id,
      title,
      sub: [m.search.types.setup, t.setupAlt(s.id)].filter(Boolean).join(sep),
      href: `/setups/${s.id}`,
      t: fold(title),
      a: fold([...LOCALES.map((l) => NAMES[l].setups[s.id] ?? ''), s.id.replaceAll('-', ' ')].join(' | ')),
      body: fold(prose.setups[s.id]?.purpose ?? ''),
    });
  }
  for (const f of FAMILIES) {
    const title = t.familyName(f.id);
    out.push({
      type: 'family',
      id: f.id,
      title,
      sub: [m.search.types.family, t.familyAlt(f.id)].filter(Boolean).join(sep),
      href: `/connections/${f.id}`,
      t: fold(title),
      a: fold([...LOCALES.map((l) => NAMES[l].families[f.id]), f.id.replaceAll('-', ' ')].join(' | ')),
      body: fold(prose.families[f.id]?.summary ?? ''),
    });
  }
  indexes.set(t, out);
  return out;
}

function scoreEntry(e: Entry, tokens: string[]): number {
  let total = 0;
  for (const tk of tokens) {
    let s = 0;
    if (e.t.startsWith(tk)) s = 100;
    else if (` ${e.t}`.includes(` ${tk}`)) s = 80;
    else if (e.t.includes(tk)) s = 60;
    else if (` ${e.a}`.includes(` ${tk}`)) s = 50;
    else if (e.a.includes(tk)) s = 40;
    else if (e.body.includes(tk)) s = 12;
    if (!s) return 0;
    total += s;
  }
  return total;
}

/** Searches names (every language), aliases and descriptions; ignores diacritics; every term must match. */
export function search(t: I18n, query: string, opts: { types?: HitType[]; limit?: number } = {}): Entry[] {
  const tokens = fold(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const scored: { e: Entry; s: number }[] = [];
  for (const e of searchIndex(t)) {
    if (opts.types && !opts.types.includes(e.type)) continue;
    const s = scoreEntry(e, tokens);
    if (s) scored.push({ e, s });
  }
  scored.sort((x, y) => y.s - x.s || x.e.title.length - y.e.title.length || x.e.title.localeCompare(y.e.title, t.tag));
  return scored.slice(0, opts.limit ?? 50).map((x) => x.e);
}
