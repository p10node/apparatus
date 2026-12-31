/**
 * Dựng sẵn HTML cho mọi trang của mọi ngôn ngữ, sau `vite build` (plugin apparatus:after-build trong vite.config.ts
 * gọi tệp này và truyền cấu hình đã phân giải qua biến môi trường).
 *
 *   dist/index.html                      trang chủ tiếng Anh
 *   dist/apparatus/beaker/index.html     một dụng cụ, tiếng Anh
 *   dist/vi/apparatus/beaker/index.html  cùng dụng cụ, tiếng Việt
 *   dist/404.html                        trang không tìm thấy (đa số máy chủ tĩnh tự dùng tệp này)
 *   dist/sitemap.xml, dist/robots.txt    khi có SITE_URL
 *
 * Mỗi trang có <title>, mô tả, lang, canonical và hreflang riêng (src/i18n/meta.ts), nội dung đã vẽ sẵn,
 * và <link rel="modulepreload"> cho phần văn bản của đúng ngôn ngữ đó. Trên trình duyệt, src/main.tsx hydrate
 * lên phần đã vẽ thay vì vẽ lại.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '../src/App.tsx';
import { APPARATUS_IDS } from '../src/data/apparatus/index.ts';
import { FAMILIES } from '../src/data/families.ts';
import { SETUPS } from '../src/data/setups/index.ts';
import { loadProse } from '../src/content/index.ts';
import { makeI18n } from '../src/i18n/i18n.ts';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, localePath, type Locale } from '../src/i18n/locales.ts';
import { pageMeta, type PageMeta } from '../src/i18n/meta.ts';

const OUT = process.env.PRERENDER_OUT ?? 'dist';
const BASE = process.env.PRERENDER_BASE ?? '/';
const SITE = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
const started = performance.now();

const templatePath = join(OUT, 'index.html');
const manifestPath = join(OUT, '.vite', 'manifest.json');
const template = readFileSync(templatePath, 'utf8');
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT) || !template.includes('<title>')) {
  throw new Error(`${templatePath} không phải bản gốc của Vite (đã dựng sẵn rồi?). Chạy lại: bun run build`);
}
const manifest: Record<string, { file: string; imports?: string[]; isEntry?: boolean }> = JSON.parse(readFileSync(manifestPath, 'utf8'));

/** Đường dẫn ứng dụng → đường dẫn trên máy chủ (thêm thư mục gốc). */
const href = (path: string) => `${BASE.replace(/\/$/, '')}${path}`;
const abs = (path: string) => `${SITE}${href(path)}`;
const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Các chunk JS chứa văn bản của một ngôn ngữ (prose.ts và các chunk nó import, trừ gói chính đã có sẵn). */
function proseChunks(locale: Locale): string[] {
  const key = `src/content/${locale}/prose.ts`;
  if (!manifest[key]) throw new Error(`Không thấy ${key} trong manifest của Vite.`);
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

/** Các trang (đường dẫn trong một ngôn ngữ). Thêm trang mới vào App.tsx thì thêm vào đây. */
const ROUTES = [
  '/',
  '/apparatus/',
  ...APPARATUS_IDS.map((id) => `/apparatus/${id}/`),
  '/connections/',
  ...FAMILIES.map((f) => `/connections/${f.id}/`),
  '/setups/',
  ...SETUPS.map((s) => `/setups/${s.id}/`),
  '/safety/',
];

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

function page(locale: Locale, route: string, body: string, meta: PageMeta): string {
  const head: string[] = proseChunks(locale).map((f) => `<link rel="modulepreload" crossorigin href="${href(`/${f}`)}" />`);
  head.push(
    `<meta property="og:site_name" content="Apparatus" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
  );
  if (!meta.found) head.push(`<meta name="robots" content="noindex" />`);
  else if (SITE) {
    // canonical và hreflang phải là URL tuyệt đối, nên chỉ có khi biết SITE_URL.
    head.push(`<link rel="canonical" href="${abs(localePath(locale, meta.canonical))}" />`);
    for (const l of LOCALES) head.push(`<link rel="alternate" hreflang="${LOCALE_INFO[l].tag}" href="${abs(localePath(l, meta.canonical))}" />`);
    head.push(`<link rel="alternate" hreflang="x-default" href="${abs(localePath(DEFAULT_LOCALE, meta.canonical))}" />`);
    head.push(`<meta property="og:url" content="${abs(localePath(locale, meta.canonical))}" />`);
  }
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${LOCALE_INFO[locale].tag}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('</head>', `  ${head.join('\n    ')}\n  </head>`)
    .replace(ROOT, `<div id="root" data-route="${esc(route)}">${body}</div>`);
}

function write(file: string, html: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ── Dựng ───────────────────────────────────────────────────────────────
const sitemap: string[] = [];
let count = 0;
let bytes = 0;
let largest = { route: '', size: 0 };

for (const locale of LOCALES) {
  const t = makeI18n(locale, await loadProse(locale));
  const routes = ROUTES.map((r) => ({ rest: r, route: localePath(locale, r) }));
  // Song song từng nhóm nhỏ: nhanh hơn tuần tự, không dồn bộ nhớ.
  for (let i = 0; i < routes.length; i += 8) {
    await Promise.all(
      routes.slice(i, i + 8).map(async ({ rest, route }) => {
        const meta = pageMeta(t, rest);
        if (!meta.found) throw new Error(`Trang ${route} không khớp route nào trong App.tsx.`);
        const html = page(locale, route, await render(route), meta);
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

// Trang 404: không gắn data-route, để trình duyệt luôn vẽ lại theo URL thật (và đúng ngôn ngữ của URL đó).
{
  const t = makeI18n(DEFAULT_LOCALE, await loadProse(DEFAULT_LOCALE));
  const missing = '/404/';
  const html = page(DEFAULT_LOCALE, missing, await render(missing), pageMeta(t, missing)).replace(` data-route="${missing}"`, '');
  write(join(OUT, '404.html'), html);
}

if (SITE) {
  // Mỗi trang một mục cho mỗi ngôn ngữ, cùng bộ hreflang, theo khuyến nghị của Google cho trang đa ngôn ngữ.
  const urls = LOCALES.flatMap((locale) =>
    sitemap.map((rest) =>
      [
        `  <url>`,
        `    <loc>${abs(localePath(locale, rest))}</loc>`,
        ...LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${LOCALE_INFO[l].tag}" href="${abs(localePath(l, rest))}" />`),
        `  </url>`,
      ].join('\n'),
    ),
  );
  write(
    join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
  );
  // robots.txt chỉ có tác dụng ở gốc tên miền.
  if (BASE === '/') write(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
}

// Bảng tên tệp chỉ cần cho bước này; không đưa lên máy chủ.
rmSync(join(OUT, '.vite'), { recursive: true, force: true });

const ms = Math.round(performance.now() - started);
const kb = (n: number) => `${Math.round(n / 1024)} KB`;
console.log(
  `prerender: ${count} trang (${LOCALES.length} ngôn ngữ × ${ROUTES.length}) + 404.html, ${kb(bytes)} HTML, ${ms} ms` +
    (SITE ? `, sitemap ${sitemap.length * LOCALES.length} URL` : ' — SITE_URL trống: bỏ qua canonical, hreflang, sitemap') +
    `. Lớn nhất: ${largest.route} ${kb(largest.size)}.`,
);
