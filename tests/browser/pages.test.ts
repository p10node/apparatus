/**
 * The built site, opened in a browser under the very headers of the deployment (dist/_headers, dist/_redirects).
 * CI runs this suite after the build and before deploying: with a Content-Security-Policy that blocks a script, a page
 * that hydrates with a mismatch or a wrong redirect rule, nothing goes out.
 *
 *   bun run build && bun run test:browser
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import type { Page } from 'playwright-core';
import { THEME_COLOR } from '../../src/boot.ts';
import { LOCALES, LOCALE_INFO, LOCALE_PREF_KEY, localeFile, localePath, splitLocale } from '../../src/i18n/locales.ts';
import { MESSAGES } from '../../src/i18n/messages/index.ts';
import { MARKDOWN_FILE } from '../../src/seo/head.ts';
import { ROUTES } from '../../src/seo/routes.ts';
import { CONTACT_EMAIL, REPOSITORY_URL, SITE_NAME } from '../../src/site.ts';
import { Site, listen, started } from './site.ts';

let site: Site;
beforeAll(async () => {
  site = await Site.start();
});
afterAll(() => site?.stop());

/** One representative of each kind of page. */
const PAGES = ['/', '/apparatus/', '/apparatus/burette/', '/connections/', '/connections/hose/', '/setups/', '/setups/simple-distillation/', '/safety/'];

const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme);
const themeColor = (page: Page) => page.locator('meta[name="theme-color"]').getAttribute('content');
/**
 * The tags of <head> that belong to the page (src/seo/head.ts): those in the document now, and those in the HTML the
 * server sends for the address the tab is at. They must be the same, on arrival and after any navigation.
 */
const head = (page: Page) =>
  page.evaluate(async () => {
    const tags = (d: Document) => [...d.head.querySelectorAll('[data-head]')].map((e) => e.outerHTML);
    const served = new DOMParser().parseFromString(await (await fetch(location.href)).text(), 'text/html');
    return { now: tags(document), served: tags(served), title: [document.title, served.title], canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href };
  });
/** Waits until the page title is `title`: after an in-app navigation, the URL changes first and the content renders later. */
const heading = (page: Page, title: string) => page.waitForFunction((t) => document.querySelector('h1')?.textContent === t, title);

describe('every kind of page, every language', () => {
  test.concurrent.each(LOCALES.flatMap((l) => PAGES.map((p) => localePath(l, p))))('%s', async (address) => {
    await site.tab(async (page) => {
      const said = listen(page);
      expect(await site.open(page, address)).toBe(200);
      // No error, no warning: the CSP blocks nothing, and React takes the prerendered HTML without a mismatch.
      expect(said).toEqual([]);
      // The prerendered HTML is this very page, so main.tsx hydrates it and does not render again.
      expect(await page.evaluate(() => document.getElementById('root')?.dataset.route)).toBe(address);
      expect(await page.locator('html').getAttribute('lang')).toBe(LOCALE_INFO[splitLocale(address).locale].tag);
      expect(await page.locator('h1').count()).toBe(1);
      // The inline script (src/boot.ts) ran under the CSP.
      expect(await theme(page)).toMatch(/^(light|dark)$/);
      expect(await page.locator(`footer a[href="mailto:${CONTACT_EMAIL}"]`).count()).toBe(1);
      expect(await page.locator(`footer a[href="${REPOSITORY_URL}"]`).count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      // <head> is left as the server sent it: the browser builds the same tags and finds nothing to change.
      const h = await head(page);
      expect(h.now.length).toBeGreaterThan(10);
      expect(h.now).toEqual(h.served);
      // Structured data is data, not a script: it parses, and the Content-Security-Policy said nothing about it (`said` above).
      const data = await page.locator('script[type="application/ld+json"]').textContent();
      expect(Object.keys(JSON.parse(data!))).toEqual(['@context', '@graph']);
    });
  });
});

describe('<head> follows the page', () => {
  test.concurrent('after a navigation without a reload, and after a change of language, it is the head of the page on screen', async () => {
    await site.tab(async (page) => {
      const said = listen(page);
      await site.open(page, '/');
      const home = await head(page);
      await page.locator('.nav a[href="/setups/"]').click();
      await page.waitForURL(site.url('/setups/'));
      await heading(page, MESSAGES.en.setups.title);
      const setups = await head(page);
      expect(setups.now).toEqual(setups.served);
      expect(setups.title[0]).toBe(setups.title[1]!);
      expect(setups.canonical).toMatch(/\/setups\/$/);
      expect(setups.canonical).not.toBe(home.canonical);
      await page.locator('.lang select').selectOption('vi');
      await page.waitForURL(site.url('/vi/setups/'));
      await heading(page, MESSAGES.vi.setups.title);
      const vi = await head(page);
      expect(vi.now).toEqual(vi.served);
      expect(vi.canonical).toMatch(/\/vi\/setups\/$/);
      expect(said).toEqual([]);
    });
  });

  test.concurrent('an unknown address is kept out of search results, in the browser as in the HTML sent', async () => {
    await site.tab(async (page) => {
      await site.open(page, '/vi/khong-co/');
      expect(await page.locator('meta[name="robots"]').getAttribute('content')).toBe('noindex');
      expect(await page.locator('link[rel="canonical"]').count()).toBe(0);
      expect(await page.locator('script[type="application/ld+json"]').count()).toBe(0);
    });
  });

  // A browser warns, a few seconds after the page has loaded, about a file that was preloaded and never used.
  test.concurrent.each(['/', '/vi/apparatus/burette/', '/setups/titration/', '/vi/khong-co/'])('every preloaded font is used: %s', async (address) => {
    await site.tab(async (page) => {
      const said = listen(page);
      await site.open(page, address);
      expect(await page.locator('link[rel="preload"][as="font"]').count()).toBeGreaterThan(0);
      await page.waitForTimeout(4500);
      // An unknown address answers 404, which the browser reports by itself.
      expect(said.filter((line) => !line.includes('status of 404'))).toEqual([]);
    });
  });
});

describe('the boot script runs under the CSP', () => {
  test.concurrent('a dark-theme machine gets a dark page; the toggle switches it and the choice is remembered', async () => {
    await site.tab(
      async (page) => {
        const said = listen(page);
        await site.open(page, '/apparatus/beaker/');
        expect(await theme(page)).toBe('dark');
        // The boot script also tells the browser the colour of the page, for its own toolbar.
        expect(await themeColor(page)).toBe(THEME_COLOR.dark);
        await page.locator('.icon-btn').click();
        expect(await theme(page)).toBe('light');
        expect(await themeColor(page)).toBe(THEME_COLOR.light);
        await site.open(page, '/safety/');
        expect(await theme(page)).toBe('light');
        expect(said).toEqual([]);
      },
      { colorScheme: 'dark' },
    );
  });

  test.concurrent('with Vietnamese chosen, the bare home page goes to the Vietnamese home page', async () => {
    await site.tab(async (page) => {
      await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [LOCALE_PREF_KEY, 'vi']);
      await page.goto(site.url('/'));
      await page.waitForURL(site.url('/vi/'));
      await started(page);
      await heading(page, MESSAGES.vi.home.title);
    });
  });
});

describe('once the app has taken over the page', () => {
  test.concurrent('a link navigates without a reload; switching language loads the prose of the new language', async () => {
    await site.tab(async (page) => {
      const said = listen(page);
      await site.open(page, '/');
      await page.evaluate(() => Object.assign(window, { sameDocument: true }));
      await page.locator('.nav a[href="/setups/"]').click();
      await page.waitForURL(site.url('/setups/'));
      await heading(page, MESSAGES.en.setups.title);
      // The Vietnamese prose is a dynamically imported JS chunk: script-src has to let it through.
      await page.locator('.lang select').selectOption('vi');
      await page.waitForURL(site.url('/vi/setups/'));
      await heading(page, MESSAGES.vi.setups.title);
      expect(await page.evaluate(() => (window as unknown as { sameDocument?: boolean }).sameDocument)).toBe(true);
      expect(said).toEqual([]);
    });
  });
});

describe('addresses', () => {
  test.concurrent('an unknown address: a real 404 status, and the not-found page in the language of the URL', async () => {
    await site.tab(async (page) => {
      expect(await site.open(page, '/vi/khong-co/')).toBe(404);
      await heading(page, MESSAGES.vi.notFound.title('page'));
      expect(await site.open(page, '/nothing-here/')).toBe(404);
      await heading(page, MESSAGES.en.notFound.title('page'));
    });
  });

  test.concurrent('a missing trailing / and a redundant /en prefix are both redirected by the server to the canonical address', async () => {
    await site.tab(async (page) => {
      expect(await site.open(page, '/apparatus/beaker')).toBe(200);
      expect(site.at(page)).toBe('/apparatus/beaker/');
      expect(await site.open(page, '/en/setups/titration/?x=1')).toBe(200);
      expect(site.at(page)).toBe('/setups/titration/?x=1');
      expect(await site.open(page, '/en')).toBe(200);
      expect(site.at(page)).toBe('/');
    });
  });

  test('sitemap.xml and robots.txt exist and point to the domain in SITE_URL', async () => {
    const robots = await (await fetch(site.url('/robots.txt'))).text();
    const sitemapUrl = /^Sitemap: (.+)$/m.exec(robots)?.[1];
    expect(sitemapUrl).toMatch(/^https:\/\/[^/]+\/sitemap\.xml$/);
    const sitemap = await (await fetch(site.url('/sitemap.xml'))).text();
    const origin = new URL(sitemapUrl!).origin;
    for (const l of LOCALES) expect(sitemap).toContain(`<loc>${origin}${localePath(l, '/apparatus/beaker/')}</loc>`);
  });
});

describe('for language models', () => {
  const body = async (path: string) => {
    const r = await fetch(site.url(path));
    return { status: r.status, type: r.headers.get('content-type') ?? '', robots: r.headers.get('x-robots-tag'), link: r.headers.get('link'), text: await r.text() };
  };

  test.each(LOCALES.map((l) => [l] as const))('[%s] llms.txt and llms-full.txt are served as text, out of search results; every link of llms.txt leads to a file', async (locale) => {
    const index = await body(localeFile(locale, '/llms.txt'));
    expect(index.status).toBe(200);
    expect(index.type).toStartWith('text/plain');
    expect(index.robots).toBe('noindex');
    expect(index.text).toStartWith(`# ${SITE_NAME}\n`);
    const full = await body(localeFile(locale, '/llms-full.txt'));
    expect([full.status, full.robots]).toEqual([200, 'noindex']);
    expect(full.text).toContain(MESSAGES[locale].safety.title);

    // The links carry the address of the deployment (SITE_URL); here the same paths are asked of the local server.
    const origin = /^Sitemap: (https:\/\/[^/]+)\//m.exec((await body('/robots.txt')).text)![1]!;
    const paths = [...index.text.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]!).filter((u) => u.startsWith(`${origin}/`)).map((u) => u.slice(origin.length));
    expect(paths.length).toBeGreaterThan(ROUTES.length);
    const missing: string[] = [];
    for (const p of paths) if ((await fetch(site.url(p), { method: 'HEAD' })).status !== 200) missing.push(p);
    expect(missing).toEqual([]);
  });

  test('a page links to its Markdown version, which is served as Markdown and names the page as its canonical address', async () => {
    await site.tab(async (page) => {
      for (const address of ['/', '/vi/apparatus/burette/', '/connections/hose/']) {
        await site.open(page, address);
        const href = await page.locator('link[rel="alternate"][type="text/markdown"]').getAttribute('href');
        expect(href).toBe(`${address}${MARKDOWN_FILE}`);
        const md = await body(href!);
        expect(md.status).toBe(200);
        expect(md.type).toStartWith('text/markdown');
        expect(md.text).toStartWith('# ');
        const canonical = await page.evaluate(() => document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href);
        // The text file of a page names that very page; the page of a connection type then names the Connections page.
        expect(md.link).toBe(`<${new URL(address, canonical).href}>; rel="canonical"`);
        expect(md.robots).toBeNull();
      }
      await site.open(page, '/vi/safety/');
      expect(await page.locator('footer a[href="/vi/llms.txt"]').count()).toBe(1);
    });
  });
});

describe('icons and the sharing image', () => {
  test('the files named in <head> and in the web manifest are there', async () => {
    const html = await (await fetch(site.url('/vi/apparatus/beaker/'))).text();
    const named = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"/g)].map((m) => m[1]!);
    expect(named.length).toBe(4);
    const image = /<meta property="og:image" content="https:\/\/[^/]+([^"]+)"/.exec(html)![1]!;
    expect(image).toBe('/og-vi.png');
    const manifest = (await (await fetch(site.url('/site.webmanifest'))).json()) as { icons: { src: string }[] };
    const types: Record<string, string> = {};
    for (const path of [...named, image, ...manifest.icons.map((i) => `/${i.src}`)]) {
      const r = await fetch(site.url(path));
      types[path] = `${r.status} ${r.headers.get('content-type')?.split(';')[0]}`;
    }
    expect(Object.values(types).filter((t) => !t.startsWith('200 '))).toEqual([]);
    expect(types[image]).toBe('200 image/png');
  });
});
