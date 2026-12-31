/**
 * Dựng trang trên máy chủ như bước dựng sẵn (scripts/prerender.tsx): đúng ngôn ngữ, đúng nội dung, đúng liên kết,
 * và tiêu đề / mô tả / URL chuẩn từ src/i18n/meta.ts.
 */
import { describe, expect, test } from 'bun:test';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App.tsx';
import { NAMES, loadProse } from '../../src/content/index.ts';
import { makeI18n } from '../../src/i18n/i18n.ts';
import { MESSAGES } from '../../src/i18n/messages/index.ts';
import { pageMeta } from '../../src/i18n/meta.ts';
import { CONTACT_EMAIL } from '../../src/site.ts';

async function html(url: string, basename = '/') {
  const { prelude } = await prerender(
    <StaticRouter basename={basename} location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  return new Response(prelude).text();
}

describe('dựng trang trên máy chủ', () => {
  test('trang chủ mặc định là tiếng Anh, liên kết không có tiền tố và kết thúc bằng /', async () => {
    const h = await html('/');
    expect(h).toContain(MESSAGES.en.home.title);
    expect(h).toContain('href="/apparatus/"');
    expect(h).not.toContain('href="/vi/');
  });

  test('trang tiếng Việt: nội dung tiếng Việt, liên kết giữ tiền tố /vi/', async () => {
    const h = await html('/vi/apparatus/burette/');
    expect(h).toContain(NAMES.vi.apparatus.burette.name);
    expect(h).toContain((await loadProse('vi')).apparatus.burette.summary.slice(0, 40));
    expect(h).toContain('href="/vi/apparatus/"');
  });

  test('bộ lắp: sơ đồ có ghi chú bằng đúng ngôn ngữ', async () => {
    const en = await html('/setups/simple-distillation/');
    const vi = await html('/vi/setups/simple-distillation/');
    const notesEn = (await loadProse('en')).setups['simple-distillation']!.notes!;
    const notesVi = (await loadProse('vi')).setups['simple-distillation']!.notes!;
    for (const n of notesEn) expect(en).toContain(n);
    for (const n of notesVi) expect(vi).toContain(n);
  });

  test('triển khai ở thư mục con: liên kết mang thư mục gốc', async () => {
    const h = await html('/sub/vi/', '/sub/');
    expect(h).toContain('href="/sub/vi/apparatus/"');
  });

  test('chân mọi trang có địa chỉ liên hệ, là một liên kết mailto, trong câu của đúng ngôn ngữ', async () => {
    for (const [url, locale] of [['/', 'en'], ['/vi/safety/', 'vi'], ['/vi/khong-co/', 'vi']] as const) {
      const h = await html(url);
      const [before, after] = MESSAGES[locale].layout.contact.split('{email}');
      expect(h).toContain(`<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`);
      expect(h).toContain(before!.trim());
      expect(h).toContain(after!.trim());
    }
  });

  test('đường dẫn lạ ra trang không tìm thấy, đúng ngôn ngữ', async () => {
    expect(await html('/vi/khong-co/')).toContain(MESSAGES.vi.notFound.title('page'));
    expect(await html('/nothing-here/')).toContain(MESSAGES.en.notFound.title('page'));
  });
});

describe('tiêu đề và URL chuẩn của trang', () => {
  test('mỗi loại trang có tiêu đề, mô tả, URL chuẩn', async () => {
    const en = makeI18n('en', await loadProse('en'));
    const vi = makeI18n('vi', await loadProse('vi'));
    expect(pageMeta(en, '/').title).toBe(MESSAGES.en.meta.title);
    expect(pageMeta(vi, '/apparatus/beaker/').title).toBe(MESSAGES.vi.meta.page(NAMES.vi.apparatus.beaker.name));
    expect(pageMeta(en, '/apparatus/beaker').canonical).toBe('/apparatus/beaker/');
    // Trang kiểu nối con trùng nội dung trang Kiểu nối: trỏ URL chuẩn về đó.
    expect(pageMeta(en, '/connections/hose/').canonical).toBe('/connections/');
    expect(pageMeta(en, '/setups/titration/').description.length).toBeGreaterThan(20);
    expect(pageMeta(en, '/connections/').description).not.toContain('*');
    expect(pageMeta(en, '/apparatus/not-a-thing/').found).toBe(false);
  });
});
