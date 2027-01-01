/**
 * What search engines and link previews read: the title and description of every page (src/i18n/meta.ts), the tags of
 * <head> and the structured data built from them (src/seo/), and the images and icons those tags name (public/).
 */
import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { THEME_COLOR } from '../../src/boot.ts';
import { NAMES, loadProse } from '../../src/content/index.ts';
import type { Prose } from '../../src/content/types.ts';
import { APPARATUS_IDS } from '../../src/data/apparatus/index.ts';
import { FAMILIES } from '../../src/data/families.ts';
import { SETUPS, getSetup } from '../../src/data/setups/index.ts';
import { listApparatus } from '../../src/engine/validate.ts';
import { makeI18n } from '../../src/i18n/i18n.ts';
import { LOCALES, LOCALE_INFO, localePath, type Locale } from '../../src/i18n/locales.ts';
import { DESCRIPTION_MAX, TITLE_MAX, descriptionOf, pageMeta } from '../../src/i18n/meta.ts';
import { ROBOTS_INDEX, headHtml, pageHead, type HeadTag } from '../../src/seo/head.ts';
import { ROUTES } from '../../src/seo/routes.ts';
import type { Json } from '../../src/seo/structured.ts';
import { SHARE_IMAGE } from '../../src/site.ts';

const ROOT = join(import.meta.dir, '../..');
const SITE = 'https://atlas.example';
const ENV = { site: SITE, base: '/' };
const none = (problems: unknown[]) => expect(problems).toEqual([]);

const PROSE = Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l, await loadProse(l)] as const))) as Record<Locale, Prose>;
const i18n = (l: Locale) => makeI18n(l, PROSE[l]);

const attr = (tags: HeadTag[], tag: string, key: string, value: string, want: string) => tags.find((t) => t.tag === tag && t.attrs[key] === value)?.attrs[want];
const all = (tags: HeadTag[], tag: string, key: string, value: string) => tags.filter((t) => t.tag === tag && t.attrs[key] === value);
/** The nodes of the structured data of a page, by type. */
function graph(tags: HeadTag[]): Record<string, Json> {
  const script = tags.find((t) => t.tag === 'script');
  if (!script || script.tag !== 'script') return {};
  const nodes = (JSON.parse(script.text) as { '@graph': Json[] })['@graph'];
  return Object.fromEntries(nodes.map((n) => [n['@type'] as string, n]));
}

describe('titles and descriptions', () => {
  for (const locale of LOCALES) {
    test(`[${locale}] every page has its own title, which fits in a search result`, () => {
      const t = i18n(locale);
      const seen = new Map<string, string>();
      const bad: string[] = [];
      for (const rest of ROUTES) {
        const { title } = pageMeta(t, rest);
        if (title.length > TITLE_MAX) bad.push(`${rest}: ${title.length} characters: ${title}`);
        if (seen.has(title)) bad.push(`${rest} has the title of ${seen.get(title)}: ${title}`);
        seen.set(title, rest);
      }
      none(bad);
    });

    test(`[${locale}] every description is one line of plain text that fits in a search result`, () => {
      const t = i18n(locale);
      const bad: string[] = [];
      for (const rest of ROUTES) {
        const { description } = pageMeta(t, rest);
        if (description.length < 50 || description.length > DESCRIPTION_MAX) bad.push(`${rest}: ${description.length} characters`);
        if (/[*\n]|\s{2}/.test(description)) bad.push(`${rest}: not plain one-line text: ${description}`);
      }
      none(bad);
    });
  }

  test('an item and a connection type of the same name have different titles', () => {
    const t = i18n('en');
    expect(NAMES.en.apparatus['optical-bench'].name).toBe(NAMES.en.families.optical);
    expect(pageMeta(t, '/apparatus/optical-bench/').title).not.toBe(pageMeta(t, '/connections/optical/').title);
  });

  test('a long text is cut at the end of a sentence, or failing that between two words', () => {
    const sentence = 'A flask with a flat bottom and a narrow neck, used for titration and mixing, e.g. with a burette above it.';
    expect(descriptionOf(`${sentence} ${sentence} ${sentence}`)).toBe(sentence);
    const long = `${'word '.repeat(60)}end.`;
    const cut = descriptionOf(long);
    expect(cut.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
    expect(cut).toMatch(/word…$/);
    // "e.g. a" does not end a sentence, and a short text takes what else the page holds.
    expect(descriptionOf('Holds liquids, e.g. water.', 'Uses and cautions.')).toBe('Holds liquids, e.g. water. Uses and cautions.');
    expect(descriptionOf('Read the *ports*   first.')).toBe('Read the ports first.');
  });
});

describe('the tags of <head>', () => {
  test('a page names its canonical URL, itself in every language, its sharing image and its Markdown version', () => {
    for (const locale of LOCALES) {
      const rest = '/apparatus/burette/';
      const tags = pageHead(i18n(locale), rest, ENV);
      const here = `${SITE}${localePath(locale, rest)}`;
      expect(attr(tags, 'meta', 'name', 'robots', 'content')).toBe(ROBOTS_INDEX);
      expect(attr(tags, 'link', 'rel', 'canonical', 'href')).toBe(here);
      expect(attr(tags, 'meta', 'property', 'og:url', 'content')).toBe(here);
      for (const l of LOCALES) expect(attr(tags, 'link', 'hreflang', LOCALE_INFO[l].tag, 'href')).toBe(`${SITE}${localePath(l, rest)}`);
      expect(attr(tags, 'link', 'hreflang', 'x-default', 'href')).toBe(`${SITE}${rest}`);
      expect(attr(tags, 'meta', 'property', 'og:locale', 'content')).toBe(LOCALE_INFO[locale].og);
      expect(all(tags, 'meta', 'property', 'og:locale:alternate')).toHaveLength(LOCALES.length - 1);
      expect(attr(tags, 'meta', 'property', 'og:image', 'content')).toBe(`${SITE}/${SHARE_IMAGE.file(locale)}`);
      expect(attr(tags, 'meta', 'property', 'og:type', 'content')).toBe('article');
      expect(attr(tags, 'link', 'type', 'text/markdown', 'href')).toBe(`${localePath(locale, rest)}index.html.md`);
    }
  });

  test('the page of one connection type points to the Connections page, and keeps its own Markdown version', () => {
    const tags = pageHead(i18n('en'), '/connections/hose/', ENV);
    expect(attr(tags, 'link', 'rel', 'canonical', 'href')).toBe(`${SITE}/connections/`);
    expect(attr(tags, 'link', 'type', 'text/markdown', 'href')).toBe('/connections/hose/index.html.md');
    expect(graph(tags)).toEqual(graph(pageHead(i18n('en'), '/connections/', ENV)));
  });

  test('under a base path every address carries it', () => {
    const tags = pageHead(i18n('vi'), '/setups/titration/', { site: SITE, base: '/sub/' });
    expect(attr(tags, 'link', 'rel', 'canonical', 'href')).toBe(`${SITE}/sub/vi/setups/titration/`);
    expect(attr(tags, 'link', 'type', 'text/markdown', 'href')).toBe('/sub/vi/setups/titration/index.html.md');
    expect(attr(tags, 'meta', 'property', 'og:image', 'content')).toBe(`${SITE}/sub/${SHARE_IMAGE.file('vi')}`);
  });

  test('without the address of the deployment, no tag needs an absolute URL', () => {
    const tags = pageHead(i18n('en'), '/apparatus/burette/', { site: '', base: '/' });
    expect(attr(tags, 'meta', 'name', 'robots', 'content')).toBe(ROBOTS_INDEX);
    expect(attr(tags, 'link', 'type', 'text/markdown', 'href')).toBe('/apparatus/burette/index.html.md');
    none(tags.filter((t) => t.tag === 'script' || ['canonical'].includes(t.attrs.rel ?? '') || 'hreflang' in t.attrs || ['og:url', 'og:image'].includes(t.attrs.property ?? '')));
  });

  test('a page that is not found is kept out of search results and names no other address', () => {
    const tags = pageHead(i18n('vi'), '/khong-co/', ENV);
    expect(attr(tags, 'meta', 'name', 'robots', 'content')).toBe('noindex');
    none(tags.filter((t) => t.tag !== 'meta'));
  });

  test('as HTML, every tag is marked for the browser to replace, and no text can close an element', () => {
    const tags = pageHead(i18n('en'), '/apparatus/burette/', ENV);
    const html = headHtml([...tags, { tag: 'meta', attrs: { name: 'x', content: '"<b> & co' } }, { tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify({ a: '</script>' }).replace(/</g, '\\u003c') }]);
    expect(html).toHaveLength(tags.length + 2);
    for (const line of html) expect(line).toMatch(/ data-head( \/)?>/);
    expect(html.at(-2)).toBe('<meta name="x" content="&quot;&lt;b&gt; &amp; co" data-head />');
    expect(html.at(-1)).not.toContain('</script>"');
  });
});

describe('structured data', () => {
  test('every page says what it is, with addresses on this site only', () => {
    const want: Record<string, string[]> = {
      '/': ['WebSite', 'Organization'],
      '/apparatus/': ['CollectionPage', 'BreadcrumbList', 'WebSite', 'Organization'],
      '/apparatus/burette/': ['TechArticle', 'BreadcrumbList', 'WebSite', 'Organization'],
      '/connections/': ['CollectionPage', 'BreadcrumbList', 'WebSite', 'Organization'],
      '/setups/': ['CollectionPage', 'BreadcrumbList', 'WebSite', 'Organization'],
      '/setups/titration/': ['HowTo', 'BreadcrumbList', 'WebSite', 'Organization'],
      '/safety/': ['Article', 'BreadcrumbList', 'WebSite', 'Organization'],
    };
    for (const locale of LOCALES) {
      for (const rest of ROUTES) {
        const tags = pageHead(i18n(locale), rest, ENV);
        const script = tags.find((t) => t.tag === 'script');
        expect(script).toBeDefined();
        const text = script!.tag === 'script' ? script!.text : '';
        if (want[rest]) expect(Object.keys(graph(tags))).toEqual(want[rest]!);
        // Every URL is on this site, in this language's pages, or one of the three outside addresses the site names.
        const foreign = [...text.matchAll(/"(https?:\/\/[^"]+)"/g)].map((m) => m[1]!).filter((u) => !u.startsWith(`${SITE}/`) && !/^https:\/\/(schema\.org|creativecommons\.org\/|github\.com\/p10node\/|p10node\.org)/.test(u));
        none(foreign);
        expect(text).not.toContain('</');
      }
    }
  });

  test('an item is an article about a term with its other names; the trail leads from home to the page', () => {
    const g = graph(pageHead(i18n('en'), '/apparatus/burette/', ENV));
    const about = g.TechArticle!.about as Json;
    expect(about.name).toBe(NAMES.en.apparatus.burette.name);
    expect(about.alternateName).toContain(NAMES.vi.apparatus.burette.name);
    for (const alias of NAMES.en.apparatus.burette.aliases ?? []) expect(about.alternateName).toContain(alias);
    const trail = g.BreadcrumbList!.itemListElement as Json[];
    expect(trail.map((s) => s.item)).toEqual([`${SITE}/`, `${SITE}/apparatus/`, `${SITE}/apparatus/burette/`]);
    expect(trail.map((s) => s.position)).toEqual([1, 2, 3]);
  });

  test('a setup is a how-to: the apparatus to prepare as tools, the assembly order and the procedure as steps', () => {
    const id = 'simple-distillation';
    const g = graph(pageHead(i18n('vi'), `/setups/${id}/`, ENV));
    const howTo = g.HowTo!;
    const text = PROSE.vi.setups[id]!;
    expect((howTo.tool as Json[]).map((t) => t.name)).toEqual(listApparatus(getSetup(id)!.diagram).map((it) => NAMES.vi.apparatus[it.id as keyof typeof NAMES.vi.apparatus].name));
    const [assembly, procedure] = howTo.step as Json[];
    expect((assembly!.itemListElement as Json[]).map((s) => s.text)).toEqual(text.assembly);
    expect((procedure!.itemListElement as Json[]).map((s) => s.text)).toEqual(text.procedure);
    expect(howTo.inLanguage).toBe('vi');
  });

  test('a list page lists every entry, in order', () => {
    const t = i18n('en');
    const count = (rest: string) => ((graph(pageHead(t, rest, ENV)).CollectionPage!.mainEntity as Json).itemListElement as Json[]).length;
    expect(count('/apparatus/')).toBe(APPARATUS_IDS.length);
    expect(count('/setups/')).toBe(SETUPS.length);
    expect(count('/connections/')).toBe(FAMILIES.length);
  });
});

describe('the files the tags name', () => {
  /** Width and height of a PNG file, from its header. */
  const size = (file: string) => {
    const b = readFileSync(file);
    expect(b.subarray(1, 4).toString()).toBe('PNG');
    return [b.readUInt32BE(16), b.readUInt32BE(20)];
  };

  test('every language has its sharing image, of the declared size', () => {
    for (const l of LOCALES) expect(size(join(ROOT, 'public', SHARE_IMAGE.file(l)))).toEqual([SHARE_IMAGE.width, SHARE_IMAGE.height]);
  });

  test('every icon named in index.html and in the web manifest exists', () => {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
    const linked = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="\/([^"]+)"/g)].map((m) => m[1]!);
    expect(linked).toContain('favicon.ico');
    expect(linked).toContain('site.webmanifest');
    const manifest = JSON.parse(readFileSync(join(ROOT, 'public/site.webmanifest'), 'utf8')) as { icons: { src: string; sizes: string }[]; background_color: string; theme_color: string };
    none([...linked, ...manifest.icons.map((i) => i.src), 'icon-512.png'].filter((f) => !existsSync(join(ROOT, 'public', f))));
    for (const icon of manifest.icons) if (icon.src.endsWith('.png')) expect(size(join(ROOT, 'public', icon.src)).join('x')).toBe(icon.sizes);
    expect(manifest.background_color).toBe(THEME_COLOR.light);
    expect(manifest.theme_color).toBe(THEME_COLOR.light);
  });

  test('the colour given to the browser toolbar is the background of the page in each theme', () => {
    const css = readFileSync(join(ROOT, 'src/styles/base.css'), 'utf8');
    const paper = (block: string) => /--paper:\s*(#[0-9a-f]{6})/i.exec(css.slice(css.indexOf(block)))?.[1];
    expect(paper(':root')).toBe(THEME_COLOR.light);
    expect(paper("[data-theme='dark']")).toBe(THEME_COLOR.dark);
  });
});
