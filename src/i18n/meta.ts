/**
 * Title, description and canonical URL of every page: one pure function, shared by
 *   - the browser (Layout sets document.title on navigation),
 *   - the prerender step (scripts/prerender.tsx writes them into <head>: title, description, canonical, hreflang).
 */
import { matchPath } from 'react-router-dom';
import { APPARATUS_IDS, isApparatusId } from '../data/apparatus/index.ts';
import { FAMILIES, getFamily } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { CATEGORY_ORDER } from '../data/taxonomy.ts';
import type { FamilyId } from '../data/types.ts';
import type { I18n } from './i18n.ts';
import { withSlash } from './locales.ts';

export interface PageMeta {
  title: string;
  description: string;
  /** Path (without the language prefix) of the canonical version of this page; a page with duplicate content points to the original. */
  canonical: string;
  found: boolean;
}

/** Strips the *emphasis* marks of interface text (components/Rich.tsx) and shortens it for the description tag. */
const plain = (s: string, max = 300) => {
  const t = s.replace(/\*([^*]+)\*/g, '$1').replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : t;
};

/** `rest`: the path within the language, e.g. '/apparatus/beaker/' (the /vi prefix already removed). */
export function pageMeta(t: I18n, rest: string): PageMeta {
  const { m, prose } = t;
  const page = (title: string, description: string, canonical = rest): PageMeta => ({
    title: m.meta.page(title),
    description: plain(description),
    canonical: withSlash(canonical),
    found: true,
  });
  const at = (pattern: string) => matchPath(pattern, rest);

  if (at('/')) return { title: m.meta.title, description: m.meta.description, canonical: '/', found: true };
  if (at('/apparatus')) return page(m.catalog.title, m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length));
  const a = at('/apparatus/:id')?.params.id;
  if (a && isApparatusId(a)) return page(t.name(a), prose.apparatus[a].summary);
  if (at('/connections')) return page(m.connections.title, m.connections.lede(FAMILIES.length));
  const f = at('/connections/:id')?.params.id;
  if (f && getFamily(f as FamilyId)) return page(t.familyName(f as FamilyId), prose.families[f as FamilyId].summary, '/connections/');
  if (at('/setups')) return page(m.setups.title, m.setups.lede(SETUPS.length));
  const s = at('/setups/:id')?.params.id;
  if (s && getSetup(s)) return page(t.setupName(s), prose.setups[s]!.purpose);
  if (at('/safety')) return page(m.safety.title, prose.safety.intro);
  return { title: m.meta.page(m.notFound.title('page')), description: m.notFound.body, canonical: withSlash(rest), found: false };
}
