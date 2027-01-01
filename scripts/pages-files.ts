/**
 * Writes the two files Cloudflare Pages reads at the root of the deployed folder. Runs after the prerender step
 * (the apparatus:after-build plugin in vite.config.ts runs this file, with the same configuration as scripts/prerender.tsx).
 *
 *   dist/_headers    security headers, Content-Security-Policy and caching for every static response; what search engines
 *                    are told about the Markdown files written for language models (scripts/llms.ts)
 *   dist/_redirects  /en/… (a redundant spelling of the default language) → the unprefixed path, with a real 301
 *
 * Every page has exactly one inline <script>: src/boot.ts, which sets the light / dark theme before the first paint. The CSP
 * allows it by its sha256 instead of 'unsafe-inline'. The hash is taken from the pages just rendered, never copied by hand,
 * so editing that script cannot leave a stale hash behind that silently breaks the dark theme.
 *
 * Other static hosts ignore both files; to get the same headers there, copy the content of _headers into the configuration of the host.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Glob } from 'bun';
import { DEFAULT_LOCALE, LOCALES, localeFile } from '../src/i18n/locales.ts';
import { MARKDOWN_FILE } from '../src/seo/head.ts';

const OUT = process.env.PRERENDER_OUT ?? 'dist';
/** The base path of the deployment without its trailing /: '' when BASE_PATH=/, '/apparatus' when BASE_PATH=/apparatus/. */
const ROOT = (process.env.PRERENDER_BASE ?? '/').replace(/\/+$/, '');
const SITE = (process.env.SITE_URL ?? '').replace(/\/+$/, '');
if (!existsSync(join(OUT, '404.html'))) throw new Error(`pages-files: ${join(OUT, '404.html')} is missing; the prerender step has not run. Run: bun run build`);

// ── _headers ───────────────────────────────────────────────────────────

// Only inline scripts that run are counted: a script with src is already covered by 'self', and a JSON data block is not code,
// so the CSP does not consider it. The browser hashes the exact text of the element as the server sends it, so nothing is trimmed here.
const hashes = new Set<string>();
for (const file of new Glob('**/*.html').scanSync({ cwd: OUT })) {
  const html = readFileSync(join(OUT, file), 'utf8');
  for (const [, attrs = '', body = ''] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
}
if (!hashes.size) throw new Error('pages-files: no inline script found in the rendered HTML (src/boot.ts must be on every page).');

/**
 * Everything the site is allowed to load:
 *
 *   script-src   the JS bundle of the site (including the prose chunk of each language) and the inline script above.
 *   style-src    the stylesheet of the site. React sets styles through the CSSOM, which the CSP does not block, so there is
 *                no need for 'unsafe-inline'; the prerendered HTML has no style attribute.
 *   img-src      only the site's own files (the favicon). The drawings of apparatus are SVG drawn in the page, not images.
 *   font-src     self-hosted fonts (fontsource); data: for the small subsets Vite may inline into the CSS.
 *   connect-src  only the site itself. No outside API is called.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "img-src 'self'",
  "font-src 'self' data:",
  "style-src 'self'",
  ['script-src', "'self'", ...hashes].join(' '),
  "connect-src 'self'",
].join('; ');

// The site uses none of the features below: switched off for the site and for anything it embeds.
const permissions =
  'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=()';

// ── The Markdown files ─────────────────────────────────────────────────

/**
 * The Markdown version of a page holds the same text as the page. It names the page as its canonical address, in a Link
 * header (a Markdown file has no <head> to say it in), so that a search engine lists the page and not its text file.
 * _headers has no pattern for "any depth": one rule per depth at which such a file exists, with a placeholder per folder.
 */
const depths = new Set<number>();
for (const file of new Glob(`**/${MARKDOWN_FILE}`).scanSync({ cwd: OUT })) depths.add(file.split('/').length - 1);
const markdownRules = SITE
  ? [...depths]
      .sort((a, b) => a - b)
      .map((depth) => {
        const folders = Array.from({ length: depth }, (_, i) => `:${String.fromCharCode(97 + i)}/`).join('');
        return `${ROOT}/${folders}${MARKDOWN_FILE}\n  Link: <${SITE}${ROOT}/${folders}>; rel="canonical"`;
      })
  : [];

/** llms.txt and llms-full.txt are read by programs that ask for them by name; they are not pages to land on from a search. */
const llmsRules = LOCALES.flatMap((l) => ['/llms.txt', '/llms-full.txt'].map((f) => `${ROOT}${localeFile(l, f)}\n  X-Robots-Tag: noindex`));

// Pages joins the values of one header set by two matching rules with a comma, so Cache-Control is set only for
// /assets/*. HTML keeps the default of Pages (max-age=0, must-revalidate): pages name hashed files, so
// they have to be revalidated on every visit.
const headers = `# Written by scripts/pages-files.ts at build time. Do not edit by hand: change the script and build again.

${ROOT}/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: ${permissions}
  Content-Security-Policy: ${csp}

# Vite puts a content hash in the name of every file under /assets/ (JS, CSS, fonts, the prose of each language):
# new content is a new URL, so they can be kept for a year.
${ROOT}/assets/*
  Cache-Control: public, max-age=31536000, immutable

# The *.pages.dev addresses are copies of the main domain: keep search engines from indexing them.
https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex

# The atlas as Markdown, for language models (scripts/llms.ts). The text file of a page points to the page.
${[...markdownRules, ...llmsRules].join('\n\n')}
`;

// The limit of Pages: a line in _headers is at most 2000 characters long.
const long = headers.split('\n').find((line) => line.length > 2000);
if (long) throw new Error(`pages-files: a line is ${long.length} characters long, Cloudflare Pages takes at most 2000: ${long.slice(0, 80)}…`);

writeFileSync(join(OUT, '_headers'), headers);

// ── _redirects ─────────────────────────────────────────────────────────

// The default language has no prefix, so /en/… is a second address of the same page. In the browser,
// StripDefault (src/App.tsx) already goes to the canonical address; here the server answers with a real 301, so that
// search engines and old links do not end at a 404 page.
const redirects = [
  '# Written by scripts/pages-files.ts at build time. Redundant prefix of the default language → the canonical address.',
  `${ROOT}/${DEFAULT_LOCALE} ${ROOT}/ 301`,
  `${ROOT}/${DEFAULT_LOCALE}/* ${ROOT}/:splat 301`,
  '',
].join('\n');
writeFileSync(join(OUT, '_redirects'), redirects);

console.log(
  `pages-files: _headers (${hashes.size} inline script hashes in the CSP, ${markdownRules.length + llmsRules.length} rules for the Markdown files), _redirects (${redirects.split('\n').length - 2} rules).`,
);
