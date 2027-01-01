/**
 * The atlas as Markdown for language models (src/llms/markdown.ts): llms.txt, llms-full.txt and the Markdown version of
 * every page. Complete, in the right language, and with no link that leads nowhere.
 */
import { describe, expect, test } from 'bun:test';
import { NAMES, loadProse } from '../../src/content/index.ts';
import type { Prose } from '../../src/content/types.ts';
import { APPARATUS_IDS } from '../../src/data/apparatus/index.ts';
import { FAMILIES } from '../../src/data/families.ts';
import { SETUPS, getSetup } from '../../src/data/setups/index.ts';
import { listConnections } from '../../src/engine/validate.ts';
import { makeI18n } from '../../src/i18n/i18n.ts';
import { LOCALES, localeFile, localePath, type Locale } from '../../src/i18n/locales.ts';
import { pageMeta } from '../../src/i18n/meta.ts';
import { links, llmsFull, llmsIndex, pageMarkdown } from '../../src/llms/markdown.ts';
import { partnersOf } from '../../src/lib/compat.ts';
import { getApparatus } from '../../src/data/apparatus/index.ts';
import { MARKDOWN_FILE } from '../../src/seo/head.ts';
import { ROUTES } from '../../src/seo/routes.ts';
import { REPOSITORY_URL, SITE_NAME } from '../../src/site.ts';

const SITE = 'https://atlas.example';
const url = (path: string) => `${SITE}${path}`;
const none = (problems: unknown[]) => expect(problems).toEqual([]);

const PROSE = Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l, await loadProse(l)] as const))) as Record<Locale, Prose>;
const i18n = (l: Locale) => makeI18n(l, PROSE[l]);

/** Every address that exists on the site: the pages, their Markdown versions and the files written next to them. */
const EXISTS = new Set(
  LOCALES.flatMap((l) => [
    ...ROUTES.flatMap((rest) => [url(localePath(l, rest)), url(localeFile(l, `${rest}${MARKDOWN_FILE}`))]),
    url(localeFile(l, '/llms.txt')),
    url(localeFile(l, '/llms-full.txt')),
  ]),
).add(url('/sitemap.xml'));

/** The targets of the Markdown links of a text, and the bare addresses written in it. */
const targets = (text: string) => [...text.matchAll(/\]\((https?:[^)\s]+)\)/g), ...text.matchAll(/(?<![(<])\b(https?:\/\/[^\s)]+[^\s).,;:])/g)].map((m) => m[1]!);
const dead = (text: string) => [...new Set(targets(text))].filter((u) => !EXISTS.has(u) && u !== REPOSITORY_URL);
/** What a bug in the text-building code leaves behind. */
const BROKEN = /undefined|\[object |NaN|\{\w+\}/;

for (const locale of LOCALES) {
  const t = i18n(locale);
  const toMarkdown = links(locale, url, 'markdown');
  const toPage = links(locale, url, 'page');

  describe(`[${locale}] llms.txt`, () => {
    const text = llmsIndex(t, toMarkdown);

    test('opens the way llmstxt.org asks: the name, a summary in a quote, then text and lists of links under headings', () => {
      const lines = text.split('\n');
      expect(lines[0]).toBe(`# ${SITE_NAME}`);
      expect(lines[2]).toBe(`> ${pageMeta(t, '/').description}`);
      expect(text).not.toMatch(BROKEN);
      // Below the first second-level heading there are only headings and links, one per line.
      const lists = lines.slice(lines.findIndex((l) => l.startsWith('## ')));
      none(lists.filter((l) => l && !l.startsWith('## ') && !/^- \[[^\]]+\]\(\S+\): \S/.test(l)));
      expect(lists.filter((l) => l.startsWith('## ')).at(-1)).toBe('## Optional');
    });

    test('links to the Markdown version of every page, once, and to nothing that does not exist', () => {
      const found = targets(text);
      none(ROUTES.map((rest) => url(localeFile(locale, `${rest}${MARKDOWN_FILE}`))).filter((u) => found.filter((x) => x === u).length !== 1));
      none(dead(text));
      for (const other of LOCALES.filter((l) => l !== locale)) expect(found).toContain(url(localeFile(other, '/llms.txt')));
      expect(found).toContain(url(localeFile(locale, '/llms-full.txt')));
      expect(found).toContain(REPOSITORY_URL);
    });

    test('names every item, setup and connection type in this language', () => {
      for (const id of APPARATUS_IDS) expect(text).toContain(`[${NAMES[locale].apparatus[id].name}](`);
      for (const s of SETUPS) expect(text).toContain(`[${NAMES[locale].setups[s.id]}](`);
      for (const f of FAMILIES) expect(text).toContain(`[${NAMES[locale].families[f.id]}](`);
    });
  });

  describe(`[${locale}] the Markdown version of a page`, () => {
    test('every page has one: a title, the address of the page, its credit, and no dead link', () => {
      const bad: string[] = [];
      for (const rest of ROUTES) {
        const text = pageMarkdown(t, rest, toMarkdown);
        if (text === null) {
          bad.push(`${rest}: none`);
          continue;
        }
        if (!/^# \S/.test(text)) bad.push(`${rest}: no title`);
        if (!text.includes(`: ${url(localePath(locale, rest))}\n`)) bad.push(`${rest}: does not give the address of its page`);
        if (!text.trimEnd().endsWith(t.m.layout.footNote)) bad.push(`${rest}: does not end with what the text is not`);
        if (BROKEN.test(text)) bad.push(`${rest}: ${BROKEN.exec(text)![0]}`);
        if (/\n{3,}/.test(text)) bad.push(`${rest}: more than one empty line in a row`);
        bad.push(...dead(text).map((u) => `${rest}: dead link ${u}`));
      }
      none(bad);
      expect(pageMarkdown(t, '/nothing-here/', toMarkdown)).toBeNull();
    });

    test('an item: every section of its text under the heading of the site, and everything that fits each port', () => {
      const id = 'liebig-condenser';
      const text = pageMarkdown(t, `/apparatus/${id}/`, toMarkdown)!;
      const prose = PROSE[locale].apparatus[id];
      expect(text).toStartWith(`# ${NAMES[locale].apparatus[id].name}\n`);
      for (const line of [prose.summary, ...prose.uses, ...prose.howTo, ...prose.cautions, ...(prose.tips ?? []), ...(prose.alternatives ?? [])]) expect(text).toContain(line);
      for (const h of [t.m.apparatus.uses, t.m.apparatus.howTo, t.m.apparatus.cautions, t.m.apparatus.portsTitle]) expect(text).toContain(`\n## ${h}\n`);
      for (const other of LOCALES.filter((l) => l !== locale)) expect(text).toContain(NAMES[other].apparatus[id].name);
      // The same derivation as the page: every partner of every port is named, with a link to its own Markdown version.
      for (const port of getApparatus(id)!.ports) {
        expect(text).toContain(`**${t.port(id, port.id)}**`);
        for (const p of partnersOf(id, port)) expect(text).toContain(`[${t.name(p.id)}](${url(localeFile(locale, `/apparatus/${p.id}/${MARKDOWN_FILE}`))})`);
      }
    });

    test('a setup: its numbered parts, its steps, and one table row per connection', () => {
      const id = 'simple-distillation';
      const text = pageMarkdown(t, `/setups/${id}/`, toMarkdown)!;
      const prose = PROSE[locale].setups[id]!;
      for (const line of [prose.purpose, prose.principle, ...prose.assembly, ...prose.procedure, ...prose.cautions]) expect(text).toContain(line);
      for (const role of Object.values(prose.roles ?? {})) expect(text).toContain(role);
      const rows = text.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| ---'));
      expect(rows).toHaveLength(listConnections(getSetup(id)!.diagram).length + 1);
      // Four cells a row; a | inside a cell would add one.
      none(rows.filter((r) => r.replaceAll('\\|', '').split('|').length !== 6));
    });
  });

  describe(`[${locale}] llms-full.txt`, () => {
    const text = llmsFull(t, toPage);

    test('holds every item, connection type and setup and the safety page, each under its own heading', () => {
      expect(text).toStartWith(`# ${SITE_NAME}: `);
      expect(text).not.toMatch(BROKEN);
      const headings = new Set(text.split('\n').filter((l) => l.startsWith('### ')));
      none(APPARATUS_IDS.filter((id) => !headings.has(`### ${NAMES[locale].apparatus[id].name}`)));
      none(SETUPS.filter((s) => !headings.has(`### ${NAMES[locale].setups[s.id]}`)));
      none(FAMILIES.filter((f) => !headings.has(`### ${NAMES[locale].families[f.id]}`)));
      expect(text).toContain(`\n## ${t.m.safety.title}\n`);
      for (const id of ['beaker', 'multimeter', 'microscope'] as const) for (const line of PROSE[locale].apparatus[id].howTo) expect(text).toContain(line);
      for (const line of PROSE[locale].safety.before) expect(text).toContain(line);
    });

    test('its links open the pages themselves, the addresses to cite', () => {
      none(dead(text));
      none(targets(text).filter((u) => u.endsWith(MARKDOWN_FILE)));
      expect(targets(text)).toContain(url(localePath(locale, '/apparatus/burette/')));
    });
  });
}

describe('addresses', () => {
  test('without the address of the deployment, links start at the base path', () => {
    const L = links('vi', (path) => `/sub${path}`, 'markdown');
    expect(L.page('/apparatus/beaker/')).toBe('/sub/vi/apparatus/beaker/');
    expect(L.ref('/apparatus/beaker')).toBe(`/sub/vi/apparatus/beaker/${MARKDOWN_FILE}`);
    expect(L.file('/llms.txt')).toBe('/sub/vi/llms.txt');
    expect(L.in('en').file('/llms.txt')).toBe('/sub/llms.txt');
    expect(L.root('/sitemap.xml')).toBe('/sub/sitemap.xml');
  });
});
