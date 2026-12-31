/**
 * Trang đã build, mở trong trình duyệt dưới đúng tiêu đề của bản triển khai (dist/_headers, dist/_redirects).
 * CI chạy bộ này sau khi build và trước khi triển khai: một Content-Security-Policy chặn nhầm script, một trang
 * hydrate lệch hay một luật chuyển hướng sai thì không có gì được đưa lên.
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

/** Mỗi loại trang một đại diện. */
const PAGES = ['/', '/apparatus/', '/apparatus/burette/', '/connections/', '/connections/hose/', '/setups/', '/setups/simple-distillation/', '/safety/'];

const theme = (page: Page) => page.evaluate(() => document.documentElement.dataset.theme);
/** Chờ tới khi tiêu đề trang là `title`: sau một lần chuyển trang trong ứng dụng, URL đổi trước, nội dung vẽ sau. */
const heading = (page: Page, title: string) => page.waitForFunction((t) => document.querySelector('h1')?.textContent === t, title);

describe('mỗi loại trang, mỗi ngôn ngữ', () => {
  test.concurrent.each(LOCALES.flatMap((l) => PAGES.map((p) => localePath(l, p))))('%s', async (address) => {
    await site.tab(async (page) => {
      const said = listen(page);
      expect(await site.open(page, address)).toBe(200);
      // Không lỗi, không cảnh báo: CSP không chặn gì, React nhận HTML dựng sẵn mà không lệch.
      expect(said).toEqual([]);
      // HTML dựng sẵn đúng trang này, nên main.tsx hydrate chứ không vẽ lại.
      expect(await page.evaluate(() => document.getElementById('root')?.dataset.route)).toBe(address);
      expect(await page.locator('html').getAttribute('lang')).toBe(LOCALE_INFO[splitLocale(address).locale].tag);
      expect(await page.locator('h1').count()).toBe(1);
      // Script nhúng (src/boot.ts) đã chạy dưới CSP.
      expect(await theme(page)).toMatch(/^(light|dark)$/);
      expect(await page.locator(`footer a[href="mailto:${CONTACT_EMAIL}"]`).count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    });
  });
});

describe('script khởi động chạy dưới CSP', () => {
  test.concurrent('máy đặt nền tối thì trang mở ra nền tối; nút chuyển đổi được và ghi nhớ', async () => {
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

  test.concurrent('đã chọn tiếng Việt thì mở trang chủ trần sẽ sang trang chủ tiếng Việt', async () => {
    await site.tab(async (page) => {
      await page.addInitScript(([key, value]) => localStorage.setItem(key!, value!), [LOCALE_PREF_KEY, 'vi']);
      await page.goto(site.url('/'));
      await page.waitForURL(site.url('/vi/'));
      await started(page);
      await heading(page, MESSAGES.vi.home.title);
    });
  });
});

describe('sau khi ứng dụng nhận trang', () => {
  test.concurrent('bấm liên kết chuyển trang không tải lại; đổi ngôn ngữ nạp văn bản của ngôn ngữ mới', async () => {
    await site.tab(async (page) => {
      const said = listen(page);
      await site.open(page, '/');
      await page.evaluate(() => Object.assign(window, { sameDocument: true }));
      await page.locator('.nav a[href="/setups/"]').click();
      await page.waitForURL(site.url('/setups/'));
      await heading(page, MESSAGES.en.setups.title);
      // Văn bản tiếng Việt là một chunk JS nạp động: script-src phải cho qua.
      await page.locator('.lang select').selectOption('vi');
      await page.waitForURL(site.url('/vi/setups/'));
      await heading(page, MESSAGES.vi.setups.title);
      expect(await page.evaluate(() => (window as unknown as { sameDocument?: boolean }).sameDocument)).toBe(true);
      expect(said).toEqual([]);
    });
  });
});

describe('địa chỉ', () => {
  test.concurrent('địa chỉ lạ: mã 404 thật, trang "không tìm thấy" bằng ngôn ngữ của URL', async () => {
    await site.tab(async (page) => {
      expect(await site.open(page, '/vi/khong-co/')).toBe(404);
      await heading(page, MESSAGES.vi.notFound.title('page'));
      expect(await site.open(page, '/nothing-here/')).toBe(404);
      await heading(page, MESSAGES.en.notFound.title('page'));
    });
  });

  test.concurrent('thiếu / ở cuối và tiền tố /en thừa đều được máy chủ chuyển về địa chỉ chuẩn', async () => {
    await site.tab(async (page) => {
      expect(await site.open(page, '/apparatus/beaker')).toBe(200);
      expect(site.at(page)).toBe('/apparatus/beaker/');
      expect(await site.open(page, '/en/setups/titration/?x=1')).toBe(200);
      expect(site.at(page)).toBe('/setups/titration/?x=1');
      expect(await site.open(page, '/en')).toBe(200);
      expect(site.at(page)).toBe('/');
    });
  });

  test('sitemap.xml và robots.txt có mặt, trỏ tới tên miền trong SITE_URL', async () => {
    const robots = await (await fetch(site.url('/robots.txt'))).text();
    const sitemapUrl = /^Sitemap: (.+)$/m.exec(robots)?.[1];
    expect(sitemapUrl).toMatch(/^https:\/\/[^/]+\/sitemap\.xml$/);
    const sitemap = await (await fetch(site.url('/sitemap.xml'))).text();
    const origin = new URL(sitemapUrl!).origin;
    for (const l of LOCALES) expect(sitemap).toContain(`<loc>${origin}${localePath(l, '/apparatus/beaker/')}</loc>`);
  });
});
