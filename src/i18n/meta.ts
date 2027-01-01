/**
 * Title, description and canonical URL of every page: one pure function, shared by
 *   - the browser (Layout sets document.title and the rest of <head> on navigation),
 *   - the prerender step (scripts/prerender.tsx writes them into <head>),
 *   - the tags built from them: Open Graph, hreflang, structured data (src/seo/).
 */
import { matchPath } from 'react-router-dom';
import { APPARATUS_IDS, isApparatusId, type ApparatusId } from '../data/apparatus/index.ts';
import { FAMILIES, getFamily } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { CATEGORY_ORDER } from '../data/taxonomy.ts';
import type { FamilyId } from '../data/types.ts';
import type { I18n } from './i18n.ts';
import { withSlash } from './locales.ts';

/** What a page is, with the id of what it is about: everything the tags in <head> need to know beyond the text. */
export type PageKind =
  | { kind: 'home' | 'catalog' | 'connections' | 'setups' | 'safety' | 'missing' }
  | { kind: 'item'; id: ApparatusId }
  | { kind: 'family'; id: FamilyId }
  | { kind: 'setup'; id: string };

export type PageMeta = PageKind & {
  /** The whole <title>, with the name of the site. */
  title: string;
  /** The title without the name of the site ("Burette: uses and how to use it"): what a shared link shows, next to the name of the site. */
  headline: string;
  /** The name of the page alone ("Burette"): the headline of an article, the last step of a breadcrumb trail. */
  name: string;
  description: string;
  /** Path (without the language prefix) of the canonical version of this page; a page with duplicate content points to the original. */
  canonical: string;
  found: boolean;
};

/** What a search result shows of a title and of a description, in characters, before it cuts them. */
export const TITLE_MAX = 65;
export const DESCRIPTION_MAX = 160;

/** Interface text without its *emphasis* marks (components/Rich.tsx), on one line. */
const flat = (s: string) => s.replace(/\*([^*]+)\*/g, '$1').replace(/\s+/g, ' ').trim();

/**
 * The description tag: the text itself when it fits; otherwise its leading sentences, and when even the first one is too long,
 * its words up to the limit. A text short enough also takes `more`, which says what else the page holds.
 */
export function descriptionOf(text: string, more?: string): string {
  const t = flat(text);
  if (t.length <= DESCRIPTION_MAX) return more && t.length + 1 + more.length <= DESCRIPTION_MAX ? `${t} ${more}` : t;
  // A sentence ends at . ! ? followed by a capital letter: "e.g. a burette" and "0.1 mL" do not end one.
  let whole = '';
  for (const sentence of t.split(/(?<=[.!?])\s+(?=\p{Lu})/u)) {
    if (whole.length + sentence.length + 1 > DESCRIPTION_MAX) break;
    whole = whole ? `${whole} ${sentence}` : sentence;
  }
  if (whole.length >= DESCRIPTION_MAX / 2) return whole;
  return `${t.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}…`;
}

/** `rest`: the path within the language, e.g. '/apparatus/beaker/' (the /vi prefix already removed). */
export function pageMeta(t: I18n, rest: string): PageMeta {
  const { m, prose } = t;
  /** `titles`: from the most to the least descriptive; the first that fits, with the name of the site, is the title. */
  const page = (what: PageKind, name: string, description: string, titles = [name], canonical = rest): PageMeta => {
    const headline = titles.find((c) => m.meta.page(c).length <= TITLE_MAX) ?? titles[titles.length - 1]!;
    return { ...what, title: m.meta.page(headline), headline, name, description, canonical: withSlash(canonical), found: true };
  };
  const at = (pattern: string) => matchPath(pattern, rest);

  if (at('/')) {
    const description = m.meta.home(APPARATUS_IDS.length, FAMILIES.length, SETUPS.length);
    return { kind: 'home', title: m.meta.title, headline: m.meta.title, name: m.meta.title, description, canonical: '/', found: true };
  }
  if (at('/apparatus')) return page({ kind: 'catalog' }, m.catalog.title, descriptionOf(m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length)), m.meta.catalog(APPARATUS_IDS.length));
  const a = at('/apparatus/:id')?.params.id;
  if (a && isApparatusId(a)) return page({ kind: 'item', id: a }, t.name(a), descriptionOf(prose.apparatus[a].summary, m.meta.itemMore), m.meta.item(t.name(a)));
  if (at('/connections')) return page({ kind: 'connections' }, m.connections.title, descriptionOf(m.connections.lede(FAMILIES.length)), m.meta.connections);
  const f = at('/connections/:id')?.params.id as FamilyId | undefined;
  // The page of one connection type is the Connections page scrolled to that type: its canonical URL points there.
  if (f && getFamily(f)) return page({ kind: 'family', id: f }, t.familyName(f), descriptionOf(prose.families[f].summary), m.meta.family(t.familyName(f)), '/connections/');
  if (at('/setups')) return page({ kind: 'setups' }, m.setups.title, descriptionOf(m.setups.lede(SETUPS.length)), m.meta.setups(SETUPS.length));
  const s = at('/setups/:id')?.params.id;
  if (s && getSetup(s)) return page({ kind: 'setup', id: s }, t.setupName(s), descriptionOf(prose.setups[s]!.purpose, m.meta.setupMore), m.meta.setup(t.setupName(s)));
  if (at('/safety')) return page({ kind: 'safety' }, m.safety.title, descriptionOf(prose.safety.intro), m.meta.safety);
  const name = m.notFound.title('page');
  return { kind: 'missing', title: m.meta.page(name), headline: name, name, description: m.notFound.body, canonical: withSlash(rest), found: false };
}
