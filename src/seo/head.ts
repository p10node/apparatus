/**
 * The tags of <head> that depend on the page, besides <title> and the description: robots, canonical URL, hreflang,
 * Open Graph, the link to the Markdown version, structured data.
 *
 * One pure function builds them as data, for two readers:
 *   - the prerender step (scripts/prerender.tsx) writes them into the HTML of each page;
 *   - the browser (Layout) replaces them when the reader moves to another page without a reload, so that the canonical URL
 *     a browser shares and the tags an extension reads are those of the page on screen, not of the page first opened.
 *
 * Every tag written here carries data-head, which is how the browser finds the ones to replace.
 */
import type { I18n } from '../i18n/i18n.ts';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, localeFile, localePath, withSlash } from '../i18n/locales.ts';
import { pageMeta, type PageMeta } from '../i18n/meta.ts';
import { SHARE_IMAGE, SITE_NAME } from '../site.ts';
import { structuredData } from './structured.ts';

export interface HeadEnv {
  /** The origin of the deployment ('https://apparatus.p10node.org'), or '' when it is unknown: then no absolute URL is written. */
  site: string;
  /** The base path of the deployment, with a / at both ends. */
  base: string;
}

export type HeadTag = { tag: 'meta' | 'link'; attrs: Record<string, string> } | { tag: 'script'; attrs: Record<string, string>; text: string };

/** What a search engine may show of a page that is found: the whole snippet, a large image preview. */
export const ROBOTS_INDEX = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

/** The file name of the Markdown version of a page, next to its index.html (the convention of https://llmstxt.org). */
export const MARKDOWN_FILE = 'index.html.md';

const meta = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { name, content } });
const og = (property: string, content: string): HeadTag => ({ tag: 'meta', attrs: { property, content } });
const link = (rel: string, href: string, more: Record<string, string> = {}): HeadTag => ({ tag: 'link', attrs: { rel, ...more, href } });

/** `rest`: the path within the language, e.g. '/apparatus/beaker/'. */
export function pageHead(t: I18n, rest: string, env: HeadEnv, m: PageMeta = pageMeta(t, rest)): HeadTag[] {
  const root = env.base.replace(/\/$/, '');
  const local = (path: string) => `${root}${path}`;
  const abs = (path: string) => `${env.site}${root}${path}`;
  const article = m.kind === 'item' || m.kind === 'setup' || m.kind === 'safety';
  const tags: HeadTag[] = [
    meta('robots', m.found ? ROBOTS_INDEX : 'noindex'),
    og('og:site_name', SITE_NAME),
    og('og:type', article ? 'article' : 'website'),
    og('og:title', m.headline),
    og('og:description', m.description),
    og('og:locale', LOCALE_INFO[t.locale].og),
    ...LOCALES.filter((l) => l !== t.locale).map((l) => og('og:locale:alternate', LOCALE_INFO[l].og)),
  ];
  if (!m.found) return tags;

  // The same page as Markdown, written by scripts/llms.ts: for programs that read text, not layout.
  tags.push(link('alternate', local(localeFile(t.locale, `${withSlash(rest)}${MARKDOWN_FILE}`)), { type: 'text/markdown' }));
  if (!env.site) return tags;

  // From here on every URL is absolute, so these tags exist only when the address of the deployment is known.
  const image = abs(`/${SHARE_IMAGE.file(t.locale)}`);
  tags.push(
    link('canonical', abs(localePath(t.locale, m.canonical))),
    ...LOCALES.map((l) => link('alternate', abs(localePath(l, m.canonical)), { hreflang: LOCALE_INFO[l].tag })),
    link('alternate', abs(localePath(DEFAULT_LOCALE, m.canonical)), { hreflang: 'x-default' }),
    og('og:url', abs(localePath(t.locale, m.canonical))),
    og('og:image', image),
    og('og:image:type', 'image/png'),
    og('og:image:width', String(SHARE_IMAGE.width)),
    og('og:image:height', String(SHARE_IMAGE.height)),
    og('og:image:alt', t.m.meta.title),
    meta('twitter:card', 'summary_large_image'),
  );
  const data = structuredData(t, m, { page: (path) => abs(localePath(t.locale, path)), file: abs, image });
  // Data, not code: the Content-Security-Policy does not apply to it. "<" is escaped so that no text can close the element.
  if (data) tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(data).replace(/</g, '\\u003c') });
  return tags;
}

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** The tags as HTML, one per line, for the prerender step. */
export function headHtml(tags: HeadTag[]): string[] {
  return tags.map((t) => {
    const attrs = Object.entries(t.attrs)
      .map(([k, v]) => ` ${k}="${esc(v)}"`)
      .join('');
    return t.tag === 'script' ? `<script${attrs} data-head>${t.text}</script>` : `<${t.tag}${attrs} data-head />`;
  });
}

/** In the browser: replaces the tags of the previous page with these. Does nothing when they are already the same (the first load). */
export function applyHead(doc: Document, tags: HeadTag[]): void {
  const old = [...doc.head.querySelectorAll('[data-head]')];
  const next = tags.map((t) => {
    const el = doc.createElement(t.tag);
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
    el.setAttribute('data-head', '');
    if (t.tag === 'script') el.textContent = t.text;
    return el;
  });
  if (old.length === next.length && old.every((el, i) => el.isEqualNode(next[i]!))) return;
  for (const el of old) el.remove();
  doc.head.append(...next);
}
