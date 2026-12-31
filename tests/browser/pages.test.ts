/**
 * The built site, opened in a browser under the very headers of the deployment (dist/_headers, dist/_redirects).
 * CI runs this suite after the build and before deploying: with a Content-Security-Policy that blocks a script, a page
 * that hydrates with a mismatch or a wrong redirect rule, nothing goes out.
 *
 *   bun run build && bun run test:browser
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import type { Page } from 'playwright-core';
import { LOCALES, LOCALE_INFO, LOCALE_PREF_KEY, localePath, splitLocale } from '../../src/i18n/locales.ts';
import { MESSAGES } from '../../src/i18n/messages/index.ts';
import { CONTACT_EMAIL } from '../../src/site.ts';
import { Site, listen, started } from './site.ts';

let site: Site;
beforeAll(async () => {
  site = await Site.start();
});
afterAll(() => site?.stop());

/** One representative of each kind of page. */
const PAGES = ['/', '/apparatus/', '/apparatus/burette/', '/connections/', '/connections/hose/', '/setups/', '/setups/simple-distillation/', '/safety/'];

const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme);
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
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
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
        await page.locator('.icon-btn').click();
        expect(await theme(page)).toBe('light');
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
