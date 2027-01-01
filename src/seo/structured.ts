/**
 * The structured data of a page (schema.org, as JSON-LD): what the page is, said in a vocabulary that search engines and
 * other programs read without guessing from the layout.
 *
 *   home                 WebSite, and the Organization that publishes it
 *   a list page          CollectionPage with its ItemList: every item of apparatus, every setup, every connection type
 *   an item              TechArticle about a DefinedTerm: its name, its other names (aliases, the name in the other languages)
 *   a setup              HowTo: the apparatus as tools, the assembly order and the procedure as steps
 *   the safety page      Article
 *   every page but home  BreadcrumbList
 *
 * Everything here is already on the page in words; nothing is said only to machines. No dates are given: the site has no
 * reliable per-page date yet, and a wrong date is worse than none.
 */
import { NAMES } from '../content/index.ts';
import { APPARATUS_IDS, getApparatus } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { listApparatus } from '../engine/validate.ts';
import type { I18n } from '../i18n/i18n.ts';
import { LOCALES } from '../i18n/locales.ts';
import { pageMeta, type PageMeta } from '../i18n/meta.ts';
import { PUBLISHER, REPOSITORY_URL, SITE_NAME, TEXT_LICENSE_URL } from '../site.ts';

export type Json = Record<string, unknown>;

export interface Urls {
  /** The absolute URL of a page in the language being rendered, from its path within the language ('/apparatus/beaker/'). */
  page(rest: string): string;
  /** The absolute URL of a file at the root of the site ('/og.png'). */
  file(path: string): string;
  /** The absolute URL of the sharing image of this language. */
  image: string;
}

const list = (entries: { name: string; url: string }[]): Json => ({
  '@type': 'ItemList',
  numberOfItems: entries.length,
  itemListElement: entries.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.name, url: e.url })),
});

/** The graph of one page, or null for a page that is not found. */
export function structuredData(t: I18n, meta: PageMeta, u: Urls): Json | null {
  if (!meta.found) return null;
  // The page of one connection type is the Connections page scrolled to that type: it describes itself as that page.
  if (meta.kind === 'family') return structuredData(t, pageMeta(t, meta.canonical), u);
  const { m } = t;
  const home = u.page('/');
  const url = u.page(meta.canonical);
  const publisherId = `${u.file('/')}#publisher`;
  const siteId = `${home}#website`;

  const publisher: Json = {
    '@type': 'Organization',
    '@id': publisherId,
    name: SITE_NAME,
    url: u.file('/'),
    // Google asks for a logo it can fetch, at least 112 × 112 px.
    logo: { '@type': 'ImageObject', url: u.file('/icon-512.png'), width: 512, height: 512 },
    sameAs: [REPOSITORY_URL],
    parentOrganization: { '@type': 'Organization', name: PUBLISHER.name, url: PUBLISHER.url },
  };
  const website: Json = { '@type': 'WebSite', '@id': siteId, name: SITE_NAME, url: home, inLanguage: t.tag, publisher: { '@id': publisherId } };

  /** What every page says of itself. */
  const base: Json = {
    name: meta.name,
    description: meta.description,
    inLanguage: t.tag,
    url,
    isPartOf: { '@id': siteId },
  };
  /** What a page of text adds: who wrote it, under which licence. */
  const work: Json = {
    ...base,
    mainEntityOfPage: url,
    image: u.image,
    author: { '@id': publisherId },
    publisher: { '@id': publisherId },
    license: TEXT_LICENSE_URL,
    isAccessibleForFree: true,
  };
  const crumbs = (...steps: [name: string, rest: string][]): Json => ({
    '@type': 'BreadcrumbList',
    itemListElement: [[m.meta.homeCrumb, '/'] as [string, string], ...steps, [meta.name, meta.canonical] as [string, string]].map(([name, rest], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: u.page(rest),
    })),
  });

  const graph: Json[] = [];
  switch (meta.kind) {
    case 'home':
      graph.push({ ...website, alternateName: m.meta.title, description: meta.description, license: TEXT_LICENSE_URL }, publisher);
      return { '@context': 'https://schema.org', '@graph': graph };

    case 'catalog':
      graph.push({ '@type': 'CollectionPage', ...base, mainEntity: list(APPARATUS_IDS.map((id) => ({ name: t.name(id), url: u.page(`/apparatus/${id}/`) }))) }, crumbs());
      break;

    case 'setups':
      graph.push({ '@type': 'CollectionPage', ...base, mainEntity: list(SETUPS.map((s) => ({ name: t.setupName(s.id), url: u.page(`/setups/${s.id}/`) }))) }, crumbs());
      break;

    case 'connections':
      // Each connection type is a section of this page, under its id.
      graph.push({ '@type': 'CollectionPage', ...base, mainEntity: list(FAMILIES.map((f) => ({ name: t.familyName(f.id), url: `${url}#${f.id}` }))) }, crumbs());
      break;

    case 'item': {
      const { id } = meta;
      const names = t.names.apparatus[id];
      const others = LOCALES.filter((l) => l !== t.locale).map((l) => NAMES[l].apparatus[id].name);
      const also = [...new Set([...(names.aliases ?? []), ...others])].filter((n) => n !== names.name);
      graph.push(
        {
          '@type': 'TechArticle',
          '@id': `${url}#article`,
          headline: meta.name,
          ...work,
          articleSection: m.categories[getApparatus(id)!.category],
          about: {
            '@type': 'DefinedTerm',
            '@id': `${url}#term`,
            name: names.name,
            ...(also.length ? { alternateName: also } : {}),
            description: t.prose.apparatus[id].summary,
            termCode: id,
            inDefinedTermSet: u.page('/apparatus/'),
          },
        },
        crumbs([m.catalog.title, '/apparatus/']),
      );
      break;
    }

    case 'setup': {
      const def = getSetup(meta.id)!;
      const text = t.prose.setups[meta.id]!;
      const steps = (title: string, lines: string[]): Json => ({
        '@type': 'HowToSection',
        name: title,
        itemListElement: lines.map((line, i) => ({ '@type': 'HowToStep', position: i + 1, text: line })),
      });
      graph.push(
        {
          '@type': 'HowTo',
          '@id': `${url}#howto`,
          ...work,
          educationalLevel: m.levels[def.level],
          tool: listApparatus(def.diagram).map((it) => ({ '@type': 'HowToTool', name: t.name(it.id), requiredQuantity: it.count, url: u.page(`/apparatus/${it.id}/`) })),
          step: [steps(m.setup.assembly, text.assembly), steps(m.setup.procedure, text.procedure)],
        },
        crumbs([m.setups.title, '/setups/']),
      );
      break;
    }

    case 'safety':
      graph.push({ '@type': 'Article', '@id': `${url}#article`, headline: meta.name, ...work }, crumbs());
      break;
  }
  graph.push(website, publisher);
  return { '@context': 'https://schema.org', '@graph': graph };
}
