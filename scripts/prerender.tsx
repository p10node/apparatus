/**
 * Prerenders the HTML of every page in every language, after `vite build` (the apparatus:after-build plugin in vite.config.ts
 * runs this file and passes the resolved configuration through environment variables).
 *
 *   dist/index.html                      the English home page
 *   dist/apparatus/beaker/index.html     one item of apparatus, in English
 *   dist/vi/apparatus/beaker/index.html  the same item, in Vietnamese
 *   dist/404.html                        the not-found page (most static hosts use this file by themselves)
 *   dist/sitemap.xml, dist/robots.txt    when SITE_URL is set
 *
 * Each page has its own <title> and description (src/i18n/meta.ts), its own canonical URL, hreflang, Open Graph tags and
 * structured data (src/seo/head.ts), its content already rendered, a <link rel="modulepreload"> for the prose of its language
 * and a <link rel="preload"> for the fonts of its first screen. In the browser, src/main.tsx hydrates what is rendered
 * instead of rendering it again.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '../src/App.tsx';
import { loadProse } from '../src/content/index.ts';
import { makeI18n } from '../src/i18n/i18n.ts';
import type { I18n } from '../src/i18n/i18n.ts';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, localeFile, localePath, type Locale } from '../src/i18n/locales.ts';
import { pageMeta, type PageMeta } from '../src/i18n/meta.ts';
import { headHtml, pageHead } from '../src/seo/head.ts';
import { ROUTES } from '../src/seo/routes.ts';

const OUT = process.env.PRERENDER_OUT ?? 'dist';
const BASE = process.env.PRERENDER_BASE ?? '/';
const SITE = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
const started = performance.now();

const templatePath = join(OUT, 'index.html');
const manifestPath = join(OUT, '.vite', 'manifest.json');
const template = readFileSync(templatePath, 'utf8');
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT) || !template.includes('<title>')) {
  throw new Error(`${templatePath} is not the original template from Vite (already prerendered?). Run again: bun run build`);
}
const manifest: Record<string, { file: string; imports?: string[]; isEntry?: boolean }> = JSON.parse(readFileSync(manifestPath, 'utf8'));

/** App path → path on the server (adds the base path). */
const href = (path: string) => `${BASE.replace(/\/$/, '')}${path}`;
const abs = (path: string) => `${SITE}${href(path)}`;
const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** The JS chunks holding the prose of one language (prose.ts and the chunks it imports, except the main bundle, which is already there). */
function proseChunks(locale: Locale): string[] {
  const key = `src/content/${locale}/prose.ts`;
  if (!manifest[key]) throw new Error(`${key} is not in the Vite manifest.`);
  const out = new Set<string>();
  const walk = (k: string) => {
    const e = manifest[k];
    if (!e || e.isEntry || out.has(e.file)) return;
    out.add(e.file);
    e.imports?.forEach(walk);
  };
  walk(key);
  return [...out];
}

async function render(route: string): Promise<string> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <StaticRouter basename={BASE} location={href(route)}>
      <AppRoutes />
    </StaticRouter>,
    { onError: (e) => void errors.push(e) },
  );
  if (errors.length) throw errors[0];
  return new Response(prelude).text();
}

/**
 * The fonts of the first screen, fetched alongside the stylesheet instead of after it: less time in the fallback font, less
 * movement when the real one arrives. Only fonts every page of the kind is sure to use, because a browser warns about a
 * preloaded file it does not use: the text font, its Vietnamese subset on Vietnamese pages, and the font of the headings.
 * The file names carry a hash, so they are read from the stylesheet Vite wrote. Fonts are always fetched in CORS mode, hence crossorigin.
 */
const stylesheet = /<link rel="stylesheet"[^>]*href="([^"]+\.css)"/.exec(template)?.[1];
if (!stylesheet) throw new Error(`${templatePath} links no stylesheet.`);
const css = readFileSync(join(OUT, stylesheet.slice(href('/').length)), 'utf8');
function font(name: string): string {
  const file = new RegExp(`url\\(([^)]*/${name}-normal-[\\w-]+\\.woff2)\\)`).exec(css)?.[1];
  if (!file) throw new Error(`The font ${name} is not in ${stylesheet}.`);
  return `<link rel="preload" as="font" type="font/woff2" crossorigin href="${file}" />`;
}
const FONTS = {
  text: font('ibm-plex-sans-latin-400'),
  textVietnamese: font('ibm-plex-sans-vietnamese-400'),
  heading: font('ibm-plex-serif-latin-600'),
};

function page(t: I18n, route: string, rest: string, body: string, meta: PageMeta): string {
  const { locale } = t;
  const head: string[] = [
    FONTS.text,
    ...(locale === 'vi' ? [FONTS.textVietnamese] : []),
    // The not-found page has no heading in the serif font.
    ...(meta.found ? [FONTS.heading] : []),
    ...proseChunks(locale).map((f) => `<link rel="modulepreload" crossorigin href="${href(`/${f}`)}" />`),
    ...headHtml(pageHead(t, rest, { site: SITE, base: BASE }, meta)),
  ];
  return template
    // data-site: the address of the deployment, for the tags the browser rewrites on navigation (src/seo/head.ts).
    .replace(/<html lang="[^"]*">/, `<html lang="${LOCALE_INFO[locale].tag}"${SITE ? ` data-site="${SITE}"` : ''}>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('</head>', `  ${head.join('\n    ')}\n  </head>`)
    .replace(ROOT, `<div id="root" data-route="${esc(route)}">${body}</div>`);
}

function write(file: string, html: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ── Render ─────────────────────────────────────────────────────────────
const sitemap: string[] = [];
let count = 0;
let bytes = 0;
let largest = { route: '', size: 0 };

for (const locale of LOCALES) {
  const t = makeI18n(locale, await loadProse(locale));
  const routes = ROUTES.map((r) => ({ rest: r, route: localePath(locale, r) }));
  // In small parallel batches: faster than one by one, without piling up memory.
  for (let i = 0; i < routes.length; i += 8) {
    await Promise.all(
      routes.slice(i, i + 8).map(async ({ rest, route }) => {
        const meta = pageMeta(t, rest);
        if (!meta.found) throw new Error(`Page ${route} matches no route in App.tsx.`);
        const html = page(t, route, rest, await render(route), meta);
        write(join(OUT, route, 'index.html'), html);
        count++;
        const size = Buffer.byteLength(html);
        bytes += size;
        if (size > largest.size) largest = { route, size };
        if (meta.canonical === rest && locale === DEFAULT_LOCALE) sitemap.push(rest);
      }),
    );
  }
}

// The 404 page carries no data-route, so the browser always renders it from the real URL (and in the language of that URL).
{
  const t = makeI18n(DEFAULT_LOCALE, await loadProse(DEFAULT_LOCALE));
  const missing = '/404/';
  const html = page(t, missing, missing, await render(missing), pageMeta(t, missing)).replace(` data-route="${missing}"`, '');
  write(join(OUT, '404.html'), html);
}

if (SITE) {
  // One entry per page per language, with the same set of hreflang links, as Google recommends for multilingual sites.
  const urls = LOCALES.flatMap((locale) =>
    sitemap.map((rest) =>
      [
        `  <url>`,
        `    <loc>${abs(localePath(locale, rest))}</loc>`,
        ...LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_INFO[l].tag}" href="${abs(localePath(l, rest))}" />`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localePath(DEFAULT_LOCALE, rest))}" />`,
        `  </url>`,
      ].join('\n'),
    ),
  );
  write(
    join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
  );
  // robots.txt only has an effect at the root of a domain.
  if (BASE === '/') {
    const llms = LOCALES.map((l) => `# ${abs(localeFile(l, '/llms.txt'))}`).join('\n');
    write(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n\n# The atlas as plain Markdown, for language models (https://llmstxt.org):\n${llms}\n`);
  }
}

// The manifest is only needed for this step; it is not deployed.
rmSync(join(OUT, '.vite'), { recursive: true, force: true });

const ms = Math.round(performance.now() - started);
const kb = (n: number) => `${Math.round(n / 1024)} KB`;
console.log(
  `prerender: ${count} pages (${LOCALES.length} languages × ${ROUTES.length}) + 404.html, ${kb(bytes)} HTML, ${ms} ms` +
    (SITE ? `, sitemap ${sitemap.length * LOCALES.length} URL` : ': SITE_URL is empty, so no canonical, hreflang or sitemap') +
    `. Largest: ${largest.route} ${kb(largest.size)}.`,
);
