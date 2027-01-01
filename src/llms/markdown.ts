/**
 * The atlas as Markdown, for language models and other programs that read text, not layout (https://llmstxt.org).
 * Pure functions from the data and the text of one language to lines of Markdown; scripts/llms.ts writes the files.
 *
 *   pageMarkdown  one page: the same sections as the page of the site, under the same headings
 *   llmsIndex     llms.txt: what the atlas is, and a link to every page with one line about it
 *   llmsFull      llms-full.txt: every item, connection type and setup, and the safety page, in one file
 *
 * Nothing is written twice: the headings are the interface text of the site, the lists of what fits a port and the
 * connection table of a setup are derived by the very functions the pages use (src/lib/compat.ts, src/engine/validate.ts).
 */
import { NAMES } from '../content/index.ts';
import { APPARATUS_IDS, byCategory, byDomain, getApparatus, type ApparatusId } from '../data/apparatus/index.ts';
import { FAMILIES, getFamily } from '../data/families.ts';
import { MATES, matesOf } from '../data/mates.ts';
import { HAZARDS } from '../data/safety.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { CATEGORY_ORDER, DOMAIN_ORDER, PORT_KIND_ORDER } from '../data/taxonomy.ts';
import type { FamilyDef, FamilyId, Port, SetupDef } from '../data/types.ts';
import { assemble } from '../engine/assemble.ts';
import { listApparatus, listConnections, type ConnectionEnd } from '../engine/validate.ts';
import type { I18n } from '../i18n/i18n.ts';
import { LOCALES, LOCALE_INFO, localeFile, localePath, withSlash, type Locale } from '../i18n/locales.ts';
import { pageMeta } from '../i18n/meta.ts';
import { apparatusInFamily, partnersOf, setupsUsing, setupsWithFamily } from '../lib/compat.ts';
import { MARKDOWN_FILE } from '../seo/head.ts';
import { REPOSITORY_URL, SITE_NAME } from '../site.ts';
import { LLMS_TEXT } from './text.ts';

/** Where the links of a Markdown file point. */
export interface Links {
  /** The address of a page of the site, for a reader and for a citation: '/apparatus/beaker/' → 'https://…/apparatus/beaker/'. */
  page(rest: string): string;
  /** The address a link to another page of the atlas takes: its Markdown version (llms.txt, the page files) or the page itself (llms-full.txt). */
  ref(rest: string): string;
  /** The address of a file of this language: '/llms.txt' → 'https://…/vi/llms.txt'. */
  file(path: string): string;
  /** The same three for another language. */
  in(locale: Locale): Links;
  /** The address of a file at the root of the site, whatever the language: '/sitemap.xml'. */
  root(path: string): string;
  /**
   * True in the one file that holds every page (llms-full.txt): the items that fit a port are then given by name, without
   * a link each. Those lists are the longest part of the atlas, and every item they name is in the same file.
   */
  oneFile: boolean;
}

/**
 * `url`: from a path of the deployment ('/vi/apparatus/') to its address ('https://…/vi/apparatus/').
 * `target`: what a link to another page opens.
 */
export function links(locale: Locale, url: (path: string) => string, target: 'markdown' | 'page'): Links {
  const page = (rest: string) => url(localePath(locale, rest));
  const markdown = (rest: string) => url(localeFile(locale, `${withSlash(rest)}${MARKDOWN_FILE}`));
  return {
    page,
    ref: target === 'markdown' ? markdown : page,
    file: (path) => url(localeFile(locale, path)),
    in: (other) => links(other, url, target),
    root: url,
    oneFile: target === 'page',
  };
}

// ── Markdown ───────────────────────────────────────────────────────────

const link = (title: string, href: string) => `[${title.replace(/[[\]]/g, '\\$&')}](${href})`;
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
const heading = (depth: number, title: string) => `${'#'.repeat(depth)} ${title}`;
/** A section: its heading and its lines, or nothing when it is empty. */
const part = (depth: number, title: string, lines: string[]) => (lines.length ? ['', heading(depth, title), '', ...lines] : []);
const bullets = (xs: string[]) => xs.map((x) => `- ${x}`);
const numbered = (xs: string[]) => xs.map((x, i) => `${i + 1}. ${x}`);
const terms = (xs: { term: string; text: string }[]) => xs.map((x) => `- **${x.term}:** ${x.text}`);
const cell = (s: string) => oneLine(s).replaceAll('|', '\\|');

const itemLink = (t: I18n, id: string, L: Links) => link(t.name(id), L.ref(`/apparatus/${id}/`));
const setupLink = (t: I18n, id: string, L: Links) => link(t.setupName(id), L.ref(`/setups/${id}/`));
const familyLink = (t: I18n, id: FamilyId, L: Links) => link(t.familyName(id), L.ref(`/connections/${id}/`));

/** The line of an entry in a list of links, the form llms.txt asks for: "- [name](address): note". */
const entry = (title: string, href: string, note: string) => `- ${link(title, href)}: ${oneLine(note)}`;
const itemEntry = (t: I18n, id: ApparatusId, L: Links) => entry(t.name(id), L.ref(`/apparatus/${id}/`), t.prose.apparatus[id].summary);
const setupEntry = (t: I18n, s: SetupDef, L: Links) =>
  entry(t.setupName(s.id), L.ref(`/setups/${s.id}/`), `${t.prose.setups[s.id]!.purpose} (${[...s.domains.map((d) => t.m.domains[d].name), t.m.levels[s.level]].join(' · ')})`);
const familyEntry = (t: I18n, f: FamilyDef, L: Links) => entry(t.familyName(f.id), L.ref(`/connections/${f.id}/`), t.prose.families[f.id].summary);

// ── One item of apparatus ──────────────────────────────────────────────

/** One port: its label, its kind, what kinds it fits, and every item in the atlas that fits it, by connection type. */
function portLines(t: I18n, id: string, port: Port, index: number, L: Links): string[] {
  const { m } = t;
  const kind = m.portKinds[port.kind];
  const mates = matesOf(port.kind);
  const partners = partnersOf(id, port);
  const groups = FAMILIES.map((f) => ({ family: f.id, items: partners.filter((p) => p.family === f.id) })).filter((g) => g.items.length);
  const fits = mates.length ? ` ${m.apparatus.matesWith(mates.map((x) => t.lower(m.portKinds[x.kind].name)).join(', '), port.size)}` : '';
  return [
    `${index + 1}. **${t.port(id, port.id)}**: ${kind.name}${port.size ? ` ${port.size}` : ''}${port.fit ? ` · ${m.fits[port.fit]}` : ''}. ${kind.hint}${fits}`,
    ...(groups.length
      ? groups.map((g) => {
          const fit = g.items.map((p) => `${L.oneFile ? t.name(p.id) : itemLink(t, p.id, L)}${p.via ? ` (${m.apparatus.via(t.name(p.via))})` : ''}`);
          return `   - ${L.oneFile ? t.familyName(g.family) : familyLink(t, g.family, L)}: ${fit.join(', ')}`;
        })
      : [`   - ${m.apparatus.noPartners}`]),
  ];
}

export function itemMarkdown(t: I18n, id: ApparatusId, L: Links, depth = 1): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const def = getApparatus(id)!;
  const text = t.prose.apparatus[id];
  const names = t.names.apparatus[id];
  const used = setupsUsing(id);
  const sub = depth + 1;
  return [
    heading(depth, names.name),
    '',
    ...bullets([
      `${T.page}: ${L.page(`/apparatus/${id}/`)}`,
      ...(names.aliases?.length ? [`${m.apparatus.alsoCalled} ${names.aliases.join(', ')}`] : []),
      // The name in the other languages, each under the name of its language.
      ...LOCALES.filter((l) => l !== t.locale).map((l) => `${LOCALE_INFO[l].autonym}: ${NAMES[l].apparatus[id].name}`),
      `${m.catalog.domain}: ${def.domains.map((d) => m.domains[d].name).join(', ')}`,
      `${m.catalog.group}: ${m.categories[def.category]}`,
    ]),
    '',
    text.summary,
    ...part(sub, T.specs, terms((text.specs ?? []).map((s) => ({ term: s.label, text: s.value })))),
    ...part(sub, m.apparatus.uses, bullets(text.uses)),
    ...part(sub, m.apparatus.howTo, numbered(text.howTo)),
    ...part(sub, m.apparatus.variants, terms((text.variants ?? []).map((v) => ({ term: v.name, text: v.note })))),
    ...part(sub, m.apparatus.alternatives, bullets(text.alternatives ?? [])),
    ...part(sub, m.apparatus.cautions, bullets(text.cautions)),
    ...part(sub, m.apparatus.tips, bullets(text.tips ?? [])),
    ...part(sub, m.apparatus.portsTitle, def.ports.flatMap((p, i) => portLines(t, id, p, i, L))),
    ...part(sub, m.apparatus.pairsWith, (text.pairsWith ?? []).map((p) => `- ${itemLink(t, p.id, L)}: ${p.why}`)),
    ...part(sub, m.apparatus.inSetups(used.length), used.map((s) => `- ${setupLink(t, s.id, L)}`)),
  ];
}

// ── One connection type ────────────────────────────────────────────────

export function familyMarkdown(t: I18n, def: FamilyDef, L: Links, depth = 1): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const family = t.family(def);
  const text = family.text;
  const title = t.familyName(def.id);
  const members = apparatusInFamily(def.id);
  const setups = setupsWithFamily(def.id);
  const sub = depth + 1;
  return [
    heading(depth, title),
    '',
    // The page of one connection type is the Connections page, opened at that type.
    ...bullets([`${T.page}: ${L.page(`/connections/${def.id}/`)}`, ...LOCALES.filter((l) => l !== t.locale).map((l) => `${LOCALE_INFO[l].autonym}: ${NAMES[l].families[def.id]}`)]),
    '',
    text.summary,
    ...part(sub, m.connections.matesTitle, MATES.filter((x) => x.family === def.id).map((x) => `- ${m.portKinds[x.a].name} ⟷ ${m.portKinds[x.b].name}`)),
    ...part(sub, m.connections.howTo, numbered(text.howTo)),
    ...part(sub, m.connections.demo(title), [
      ...family.demo.parts.filter((p) => !p.silent).map((p, i) => `${i + 1}. ${itemLink(t, p.apparatus, L)}${p.role ? ` — ${p.role}` : ''}`),
      ...(text.notes?.length ? ['', `${T.diagramNotes}: ${text.notes.join('; ')}.`] : []),
    ]),
    ...part(sub, m.connections.dos, bullets(text.dos)),
    ...part(sub, m.connections.donts, bullets(text.donts)),
    ...part(sub, T.sizes, terms((text.sizes ?? []).map((s) => ({ term: s.label, text: s.value })))),
    ...part(sub, m.connections.members(members.length), members.length ? [members.map((id) => (L.oneFile ? t.name(id) : itemLink(t, id, L))).join(', ')] : []),
    ...part(sub, m.layout.nav.setups, setups.map((s) => `- ${setupLink(t, s.id, L)}`)),
  ];
}

// ── One setup ──────────────────────────────────────────────────────────

export function setupMarkdown(t: I18n, def: SetupDef, L: Links, depth = 1): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const setup = t.setup(def);
  const text = setup.text;
  const legend = assemble(setup.diagram).parts.filter((p) => p.index > 0);
  const connections = listConnections(setup.diagram);
  const partName = (key: string) => {
    const p = setup.diagram.parts.find((x) => x.key === key);
    return p ? t.name(p.apparatus) : key;
  };
  const end = (e: ConnectionEnd) => cell(`${partName(e.key)}: ${t.port(e.apparatus, e.port.id)}${e.port.size ? ` · ${e.port.size}` : ''}`);
  const related = (def.related ?? []).filter((id) => getSetup(id));
  const sub = depth + 1;
  return [
    heading(depth, t.setupName(def.id)),
    '',
    ...bullets([
      `${T.page}: ${L.page(`/setups/${def.id}/`)}`,
      ...LOCALES.filter((l) => l !== t.locale).map((l) => `${LOCALE_INFO[l].autonym}: ${NAMES[l].setups[def.id]}`),
      `${m.setups.domain}: ${def.domains.map((d) => m.domains[d].name).join(', ')}`,
      `${m.setups.level}: ${m.levels[def.level]}`,
    ]),
    '',
    text.purpose,
    // The numbered parts of the diagram, each with its role in this setup.
    ...part(sub, m.setup.parts, [
      ...legend.map((p) => `${p.index}. ${itemLink(t, p.part.apparatus, L)}${p.part.role ? `: ${p.part.role}` : ''}`),
      ...(text.notes?.length ? ['', `${T.diagramNotes}: ${text.notes.join('; ')}.`] : []),
    ]),
    ...part(sub, m.setup.principle, [text.principle]),
    ...part(sub, m.setup.assembly, numbered(text.assembly)),
    ...part(sub, m.setup.procedure, numbered(text.procedure)),
    ...part(sub, m.setup.variations, terms((text.variations ?? []).map((v) => ({ term: v.name, text: v.note })))),
    ...part(sub, m.setup.cautions, bullets(text.cautions)),
    ...part(sub, m.setup.mistakes, bullets(text.mistakes ?? [])),
    ...part(
      sub,
      m.setup.connections,
      connections.length
        ? [
            m.setup.connectionsNote,
            '',
            `| ${m.setup.col.family} | ${m.setup.col.from} | ${m.setup.col.to} | ${m.setup.col.via} |`,
            '| --- | --- | --- | --- |',
            ...connections.map((c) => `| ${cell(t.familyName(c.family))} | ${end(c.a)} | ${end(c.b)} | ${cell([c.via ? t.name(c.via) : m.setup.direct, ...(c.note ? [c.note] : [])].join('. '))} |`),
          ]
        : [],
    ),
    ...part(sub, m.setup.inventory, listApparatus(setup.diagram).map((it) => `- ${itemLink(t, it.id, L)}${it.count > 1 ? ` × ${it.count}` : ''}`)),
    ...part(sub, m.setup.related, related.map((id) => `- ${setupLink(t, id, L)}`)),
  ];
}

// ── The safety page ────────────────────────────────────────────────────

export function safetyMarkdown(t: I18n, L: Links, depth = 1): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const s = t.prose.safety;
  const sub = depth + 1;
  return [
    heading(depth, m.safety.title),
    '',
    `- ${T.page}: ${L.page('/safety/')}`,
    '',
    s.intro,
    '',
    `${s.disclaimer} **${s.emergency}**`,
    ...part(sub, m.safety.before, numbered(s.before)),
    ...part(sub, m.safety.ppe, byCategory('safety').map((id) => itemEntry(t, id, L))),
    ...part(
      sub,
      m.safety.hazards,
      HAZARDS.flatMap((h, i) => {
        const more = 'family' in h.link ? link(m.safety.linkFamily(t.familyName(h.link.family)), L.ref(`/connections/${h.link.family}/`)) : itemLink(t, h.link.apparatus, L);
        return [...(i ? [''] : []), heading(sub + 1, s.hazards[h.id].title), '', ...bullets(s.hazards[h.id].rules), `- ${more}`];
      }),
    ),
    ...part(
      sub,
      m.safety.incidents,
      s.incidents.flatMap((it, i) => [...(i ? [''] : []), heading(sub + 1, it.title), '', `**${m.safety.doNow}**`, '', ...numbered(it.doNow), '', `**${m.safety.never}**`, '', ...bullets(it.never)]),
    ),
    ...part(sub, m.safety.after, numbered(s.after)),
  ];
}

// ── The list pages and the home page ───────────────────────────────────

const byGroup = (t: I18n, L: Links, depth: number) => CATEGORY_ORDER.flatMap((c) => part(depth, t.m.categories[c], byCategory(c).map((id) => itemEntry(t, id, L))));

function catalogMarkdown(t: I18n, L: Links): string[] {
  const { m } = t;
  return [heading(1, m.catalog.title), '', `- ${LLMS_TEXT[t.locale].page}: ${L.page('/apparatus/')}`, '', m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length), ...byGroup(t, L, 2)];
}

/** The fitting table: the connection types, the pairs of port kinds each one joins, and what each kind of port is. */
function connectionsMarkdown(t: I18n, L: Links): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  return [
    heading(1, m.connections.title),
    '',
    `- ${T.page}: ${L.page('/connections/')}`,
    '',
    // The lede marks its key word with *…*, which is emphasis in Markdown too.
    m.connections.lede(FAMILIES.length),
    ...part(2, m.connections.toc, FAMILIES.map((f) => familyEntry(t, f, L))),
    ...part(2, m.connections.matesTitle, FAMILIES.map((f) => `- ${t.familyName(f.id)}: ${MATES.filter((x) => x.family === f.id).map((x) => `${t.lower(m.portKinds[x.a].name)} ⟷ ${t.lower(m.portKinds[x.b].name)}`).join('; ')}`)),
    ...part(2, T.portKinds, terms(PORT_KIND_ORDER.map((k) => ({ term: m.portKinds[k].name, text: m.portKinds[k].hint })))),
  ];
}

function setupsMarkdown(t: I18n, L: Links): string[] {
  const { m } = t;
  return [heading(1, m.setups.title), '', `- ${LLMS_TEXT[t.locale].page}: ${L.page('/setups/')}`, '', m.setups.lede(SETUPS.length), '', ...SETUPS.map((s) => setupEntry(t, s, L))];
}

/** The four sections of the site, one line each. */
const sections = (t: I18n, L: Links) => {
  const { m } = t;
  return [
    entry(m.catalog.title, L.ref('/apparatus/'), m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length)),
    entry(m.connections.title, L.ref('/connections/'), pageMeta(t, '/connections/').description),
    entry(m.setups.title, L.ref('/setups/'), m.setups.lede(SETUPS.length)),
    entry(m.safety.title, L.ref('/safety/'), pageMeta(t, '/safety/').description),
  ];
};

function homeMarkdown(t: I18n, L: Links): string[] {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const tiers = [
    [m.home.tier1.title, m.home.tier1.body],
    [m.home.tier2.title, m.home.tier2.body(FAMILIES.length)],
    [m.home.tier3.title, m.home.tier3.body],
  ];
  return [
    heading(1, SITE_NAME),
    '',
    `> ${m.home.title}`,
    '',
    `- ${T.page}: ${L.page('/')}`,
    '',
    m.home.lede,
    ...part(2, m.home.tiersTitle, numbered(tiers.map(([title, body]) => `**${title}:** ${body}`))),
    ...part(2, m.home.byDomain, DOMAIN_ORDER.map((d) => `- **${m.domains[d].name}** (${m.home.domainCount(byDomain(d).length)}): ${m.domains[d].blurb}`)),
    ...part(2, T.sections, sections(t, L)),
    '',
    `${T.fullFile}: ${L.file('/llms-full.txt')}`,
  ];
}

// ── A page ─────────────────────────────────────────────────────────────

/**
 * The Markdown version of the page at `rest` (the path within the language, e.g. '/apparatus/beaker/'), or null when
 * there is no such page. Ends with where the text comes from, its licence and what it is not.
 */
export function pageMarkdown(t: I18n, rest: string, L: Links): string | null {
  const meta = pageMeta(t, rest);
  const body = (() => {
    switch (meta.kind) {
      case 'home':
        return homeMarkdown(t, L);
      case 'catalog':
        return catalogMarkdown(t, L);
      case 'item':
        return itemMarkdown(t, meta.id, L);
      case 'connections':
        return connectionsMarkdown(t, L);
      case 'family':
        return familyMarkdown(t, getFamily(meta.id)!, L);
      case 'setups':
        return setupsMarkdown(t, L);
      case 'setup':
        return setupMarkdown(t, getSetup(meta.id)!, L);
      case 'safety':
        return safetyMarkdown(t, L);
      case 'missing':
        return null;
    }
  })();
  if (!body) return null;
  return [...body, '', '---', '', `${LLMS_TEXT[t.locale].credit({ site: L.page('/') })} ${t.m.layout.footNote}`, ''].join('\n');
}

// ── llms.txt and llms-full.txt ─────────────────────────────────────────

/** The summary and the paragraphs that say what the atlas is: the head of both files. */
function about(t: I18n, L: Links): string[] {
  const T = LLMS_TEXT[t.locale];
  const other = LOCALES.find((l) => l !== t.locale);
  const example = '/apparatus/burette/';
  return [
    `> ${pageMeta(t, '/').description}`,
    '',
    T.about({ items: APPARATUS_IDS.length, groups: CATEGORY_ORDER.length, types: FAMILIES.length, setups: SETUPS.length }),
    '',
    `${T.derived} ${T.trust(t.m.layout.footNote)}`,
    '',
    `${other ? `${T.addresses({ here: L.page(example), there: L.in(other).page(example), other, markdown: MARKDOWN_FILE })} ` : ''}${T.licence({ site: L.root('/'), repo: REPOSITORY_URL })}`,
    '',
  ];
}

export function llmsIndex(t: I18n, L: Links): string {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  return [
    heading(1, SITE_NAME),
    '',
    ...about(t, L),
    `${T.fullFile}: ${L.file('/llms-full.txt')}`,
    ...part(2, T.sections, [entry(SITE_NAME, L.ref('/'), m.home.lede), ...sections(t, L)]),
    ...byGroup(t, L, 2),
    ...part(2, m.connections.toc, FAMILIES.map((f) => familyEntry(t, f, L))),
    ...part(2, m.setups.title, SETUPS.map((s) => setupEntry(t, s, L))),
    ...part(2, T.optional, [
      ...LOCALES.filter((l) => l !== t.locale).map((l) => entry(T.edition(LOCALE_INFO[l].autonym), L.in(l).file('/llms.txt'), T.editionNote)),
      entry(T.source, REPOSITORY_URL, T.sourceNote),
      entry(T.sitemap, L.root('/sitemap.xml'), T.sitemapNote),
    ]),
    '',
  ].join('\n');
}

/** `L`: links to another page of the atlas open the page itself, which is the address to cite. */
export function llmsFull(t: I18n, L: Links): string {
  const { m } = t;
  const T = LLMS_TEXT[t.locale];
  const under = (lines: string[]) => ['', ...lines];
  return [
    heading(1, `${SITE_NAME}: ${T.fullTitle}`),
    '',
    ...about(t, L),
    `${T.indexFile}: ${L.file('/llms.txt')}`,
    ...CATEGORY_ORDER.flatMap((c) => ['', heading(2, m.categories[c]), ...byCategory(c).flatMap((id) => under(itemMarkdown(t, id, L, 3)))]),
    '',
    heading(2, m.connections.title),
    '',
    m.connections.lede(FAMILIES.length),
    ...FAMILIES.flatMap((f) => under(familyMarkdown(t, f, L, 3))),
    '',
    heading(2, m.setups.title),
    ...SETUPS.flatMap((s) => under(setupMarkdown(t, s, L, 3))),
    ...under(safetyMarkdown(t, L, 2)),
    '',
  ].join('\n');
}
