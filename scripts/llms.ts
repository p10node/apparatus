/**
 * Writes the atlas as Markdown, for language models and other programs that read text, not layout (https://llmstxt.org).
 * Runs after the prerender step (the apparatus:after-build plugin in vite.config.ts runs this file, with the same configuration).
 *
 *   dist/llms.txt                              what the atlas is, and a link to every page with one line about it
 *   dist/llms-full.txt                         the whole atlas in one file
 *   dist/apparatus/beaker/index.html.md        the Markdown version of one page, next to its index.html
 *   dist/vi/llms.txt, dist/vi/…/index.html.md  the same in Vietnamese
 *
 * The text comes from src/llms/markdown.ts. Links are absolute when SITE_URL is set, and start at the base path otherwise.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadProse } from '../src/content/index.ts';
import { makeI18n } from '../src/i18n/i18n.ts';
import { LOCALES, localeFile, localePath } from '../src/i18n/locales.ts';
import { links, llmsFull, llmsIndex, pageMarkdown } from '../src/llms/markdown.ts';
import { MARKDOWN_FILE } from '../src/seo/head.ts';
import { ROUTES } from '../src/seo/routes.ts';

const OUT = process.env.PRERENDER_OUT ?? 'dist';
const BASE = process.env.PRERENDER_BASE ?? '/';
const SITE = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
if (!existsSync(join(OUT, '404.html'))) throw new Error(`llms: ${join(OUT, '404.html')} is missing; the prerender step has not run. Run: bun run build`);

/** A path of the deployment → its address. */
const url = (path: string) => `${SITE}${BASE.replace(/\/$/, '')}${path}`;

let bytes = 0;
function write(file: string, text: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  bytes += Buffer.byteLength(text);
}
const kb = (n: number) => `${Math.round(n / 1024)} KB`;

const sizes: string[] = [];
let pages = 0;
for (const locale of LOCALES) {
  const t = makeI18n(locale, await loadProse(locale));
  const toMarkdown = links(locale, url, 'markdown');
  for (const rest of ROUTES) {
    const text = pageMarkdown(t, rest, toMarkdown);
    if (text === null) throw new Error(`llms: page ${localePath(locale, rest)} has no Markdown version.`);
    write(join(OUT, localePath(locale, rest), MARKDOWN_FILE), text);
    pages++;
  }
  const index = llmsIndex(t, toMarkdown);
  const full = llmsFull(t, links(locale, url, 'page'));
  write(join(OUT, localeFile(locale, '/llms.txt')), index);
  write(join(OUT, localeFile(locale, '/llms-full.txt')), full);
  sizes.push(`${localeFile(locale, '/llms.txt')} ${kb(Buffer.byteLength(index))}, ${localeFile(locale, '/llms-full.txt')} ${kb(Buffer.byteLength(full))}`);
}

console.log(`llms: ${sizes.join('; ')}; ${pages} pages as Markdown (${MARKDOWN_FILE}), ${kb(bytes)} in all.`);
