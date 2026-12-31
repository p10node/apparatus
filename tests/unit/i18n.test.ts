/**
 * Kiểm tra phần chữ của mọi ngôn ngữ: đủ, khớp với cấu trúc, khớp hình dạng giữa các bản dịch,
 * và tìm kiếm chéo ngôn ngữ. Thêm một ngôn ngữ vào LOCALES là các test này tự chạy cho nó.
 */
import { describe, expect, test } from 'bun:test';
import { APPARATUS_IDS, getApparatus, isApparatusId } from '../../src/data/apparatus/index.ts';
import { FAMILIES } from '../../src/data/families.ts';
import { SETUPS } from '../../src/data/setups/index.ts';
import type { Diagram } from '../../src/data/types.ts';
import { NAMES, loadProse } from '../../src/content/index.ts';
import { compareShape, untranslated } from '../../src/content/parity.ts';
import type { DiagramText, Prose } from '../../src/content/types.ts';
import { assemble } from '../../src/engine/assemble.ts';
import { makeI18n } from '../../src/i18n/i18n.ts';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, localePath, splitLocale, type Locale } from '../../src/i18n/locales.ts';
import { MESSAGES } from '../../src/i18n/messages/index.ts';
import { search } from '../../src/lib/search.ts';
import { fold } from '../../src/lib/text.ts';

const none = (problems: unknown[]) => expect(problems).toEqual([]);

const PROSE = Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l, await loadProse(l)] as const))) as Record<Locale, Prose>;

/** Chữ của một sơ đồ phải khớp sơ đồ: đủ ghi chú, vai trò chỉ cho bộ phận có thật, ghi chú mối nối chỉ cho mối nối có thật. */
function diagramTextProblems(where: string, diagram: Diagram, text: DiagramText): string[] {
  const bad: string[] = [];
  const notes = diagram.notes ?? [];
  const keys = new Set(diagram.parts.map((p) => p.key));
  if ((text.notes ?? []).length !== notes.length) bad.push(`${where}: ${(text.notes ?? []).length} ghi chú, sơ đồ có ${notes.length}`);
  for (const k of Object.keys(text.roles ?? {})) if (!keys.has(k)) bad.push(`${where}: vai trò cho bộ phận lạ "${k}"`);
  const nLinks = diagram.links?.length ?? 0;
  for (const k of Object.keys(text.links ?? {})) {
    const i = Number(k);
    if (!Number.isInteger(i) || i < 0 || i >= nLinks) bad.push(`${where}: ghi chú cho mối nối lạ "${k}"`);
  }
  return bad;
}

describe('đường dẫn theo ngôn ngữ', () => {
  test('ngôn ngữ mặc định là tiếng Anh, không có tiền tố; mọi URL kết thúc bằng /', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(localePath('en', '/apparatus/beaker')).toBe('/apparatus/beaker/');
    expect(localePath('en', '/apparatus/beaker/')).toBe('/apparatus/beaker/');
    expect(localePath('en', '/')).toBe('/');
  });

  test('ngôn ngữ khác có tiền tố, tách ra rồi ghép lại được, giữ ?query và #hash', () => {
    expect(localePath('vi', '/')).toBe('/vi/');
    expect(localePath('vi', '/apparatus?q=x')).toBe('/vi/apparatus/?q=x');
    expect(localePath('vi', '/connections/hose#top')).toBe('/vi/connections/hose/#top');
    for (const l of LOCALES) {
      for (const p of ['/', '/apparatus/', '/apparatus/beaker/', '/setups/titration/']) {
        const back = splitLocale(localePath(l, p));
        expect(back.locale).toBe(l);
        expect(back.rest).toBe(p);
      }
    }
    // Đường dẫn trông giống mã ngôn ngữ nhưng không phải: thuộc ngôn ngữ mặc định.
    expect(splitLocale('/via/').locale).toBe(DEFAULT_LOCALE);
    expect(splitLocale('/xx/apparatus/')).toEqual({ locale: DEFAULT_LOCALE, rest: '/xx/apparatus/', explicit: false });
  });

  test('mỗi ngôn ngữ có thông tin hiển thị, tên phụ chỉ tới ngôn ngữ có thật', () => {
    for (const l of LOCALES) {
      expect(LOCALE_INFO[l].autonym.length).toBeGreaterThan(0);
      const s = LOCALE_INFO[l].secondary;
      if (s) {
        expect(LOCALES).toContain(s);
        expect(s).not.toBe(l);
      }
    }
  });
});

for (const locale of LOCALES) {
  const names = NAMES[locale];
  const prose = PROSE[locale];

  describe(`[${locale}] tên`, () => {
    test('mọi dụng cụ có tên, và nhãn cho đúng từng cổng', () => {
      const bad: string[] = [];
      const table = names.apparatus as Record<string, (typeof names.apparatus)[keyof typeof names.apparatus] | undefined>;
      for (const id of APPARATUS_IDS) {
        const e = table[id];
        if (!e?.name.trim()) {
          bad.push(`${id}: thiếu tên`);
          continue;
        }
        const ports = getApparatus(id)!.ports.map((p) => p.id);
        for (const p of ports) if (!e.ports[p]?.trim()) bad.push(`${id}.${p}: thiếu nhãn cổng`);
        for (const p of Object.keys(e.ports)) if (!ports.includes(p)) bad.push(`${id}.${p}: nhãn cho cổng không tồn tại`);
      }
      for (const id of Object.keys(table)) if (!isApparatusId(id)) bad.push(`tên mồ côi: ${id}`);
      none(bad);
    });

    test('tên dụng cụ không trùng nhau', () => {
      const seen = new Map<string, string>();
      const bad: string[] = [];
      for (const id of APPARATUS_IDS) {
        const key = fold(names.apparatus[id].name);
        if (seen.has(key)) bad.push(`${id} trùng tên với ${seen.get(key)}`);
        seen.set(key, id);
      }
      none(bad);
    });

    test('mọi bộ lắp và kiểu nối có tên, không thừa', () => {
      const setupIds = new Set(SETUPS.map((s) => s.id));
      none([
        ...SETUPS.filter((s) => !names.setups[s.id]?.trim()).map((s) => `bộ lắp ${s.id}: thiếu tên`),
        ...Object.keys(names.setups).filter((id) => !setupIds.has(id)).map((id) => `tên bộ lắp mồ côi: ${id}`),
        ...FAMILIES.filter((f) => !names.families[f.id]?.trim()).map((f) => `kiểu nối ${f.id}: thiếu tên`),
      ]);
    });
  });

  describe(`[${locale}] văn bản`, () => {
    test('mọi dụng cụ có đủ các mục bắt buộc', () => {
      const bad: string[] = [];
      for (const id of APPARATUS_IDS) {
        const c = prose.apparatus[id];
        if (!c) {
          bad.push(`${id}: chưa có nội dung`);
          continue;
        }
        if (c.summary.trim().length < 30) bad.push(`${id}: mô tả quá ngắn`);
        if (c.uses.length < 2) bad.push(`${id}: cần ít nhất 2 công dụng`);
        if (c.howTo.length < 3) bad.push(`${id}: cần ít nhất 3 bước sử dụng`);
        if (c.cautions.length < 2) bad.push(`${id}: cần ít nhất 2 lưu ý`);
      }
      none(bad);
    });

    test('không có nội dung mồ côi, "thường dùng chung với" chỉ tới dụng cụ có thật', () => {
      const bad: string[] = Object.keys(prose.apparatus)
        .filter((id) => !isApparatusId(id))
        .map((id) => `nội dung mồ côi: ${id}`);
      for (const id of APPARATUS_IDS) {
        for (const pair of prose.apparatus[id]?.pairsWith ?? []) {
          if (!isApparatusId(pair.id)) bad.push(`${id} → "${pair.id}" không tồn tại`);
          if (pair.id === id) bad.push(`${id} tự chỉ vào mình`);
        }
      }
      none(bad);
    });

    test('mọi bộ lắp có đủ chữ, và chữ khớp sơ đồ', () => {
      const bad: string[] = [];
      for (const s of SETUPS) {
        const t = prose.setups[s.id];
        if (!t) {
          bad.push(`${s.id}: chưa có nội dung`);
          continue;
        }
        if (t.assembly.length < 2) bad.push(`${s.id}: thiếu thứ tự lắp`);
        if (t.procedure.length < 3) bad.push(`${s.id}: thiếu các bước tiến hành`);
        if (t.cautions.length < 2) bad.push(`${s.id}: thiếu lưu ý`);
        if (t.principle.trim().length < 60) bad.push(`${s.id}: nguyên lý quá ngắn`);
        bad.push(...diagramTextProblems(s.id, s.diagram, t));
      }
      const ids = new Set(SETUPS.map((s) => s.id));
      bad.push(...Object.keys(prose.setups).filter((id) => !ids.has(id)).map((id) => `nội dung bộ lắp mồ côi: ${id}`));
      none(bad);
    });

    test('mọi kiểu nối có đủ chữ, và chữ khớp sơ đồ minh họa', () => {
      const bad: string[] = [];
      for (const f of FAMILIES) {
        const t = prose.families[f.id];
        if (!t) {
          bad.push(`${f.id}: chưa có nội dung`);
          continue;
        }
        if (t.howTo.length < 2) bad.push(`${f.id}: thiếu cách nối`);
        if (!t.dos.length || !t.donts.length) bad.push(`${f.id}: thiếu nên / không nên`);
        bad.push(...diagramTextProblems(f.id, f.demo, t));
      }
      none(bad);
    });

    test('sơ đồ đã gắn chữ có khung hình hữu hạn, vừa phải', () => {
      const t = makeI18n(locale, prose);
      const bad: string[] = [];
      const diagrams = [
        ...SETUPS.map((s) => [s.id, t.setup(s).diagram] as const),
        ...FAMILIES.map((f) => [f.id, t.family(f).demo] as const),
      ];
      for (const [id, d] of diagrams) {
        if ((d.notes ?? []).some((n) => !n.text?.trim())) bad.push(`${id}: có ghi chú chưa có chữ`);
        const { box } = assemble(d);
        if (![box.x, box.y, box.w, box.h].every(Number.isFinite) || box.w <= 0 || box.h <= 0) bad.push(`${id}: khung hình lỗi`);
        if (box.w > 1400 || box.h > 1400) bad.push(`${id}: khung hình quá lớn (${box.w}×${box.h})`);
      }
      none(bad);
    });

    test('trang an toàn có đủ phần', () => {
      const s = prose.safety;
      expect(s.before.length).toBeGreaterThan(2);
      expect(s.after.length).toBeGreaterThan(2);
      expect(s.incidents.length).toBeGreaterThan(2);
      expect(s.emergency.trim().length).toBeGreaterThan(0);
    });
  });

  if (locale !== DEFAULT_LOCALE) {
    describe(`[${locale}] khớp với bản ${DEFAULT_LOCALE}`, () => {
      test('văn bản cùng hình dạng (cùng mục, cùng số dòng, giữ nguyên id)', () => {
        none(compareShape(PROSE[DEFAULT_LOCALE], prose));
      });
      test('tên cùng hình dạng', () => {
        none(compareShape(NAMES[DEFAULT_LOCALE], names));
      });
      test('chữ giao diện cùng hình dạng', () => {
        none(compareShape(MESSAGES[DEFAULT_LOCALE], MESSAGES[locale]));
      });
    });
  }

  test(`[${locale}] câu liên hệ có đúng một chỗ đặt {email}`, () => {
    expect(MESSAGES[locale].layout.contact.split('{email}')).toHaveLength(2);
  });

  if (locale !== 'vi') {
    test(`[${locale}] không còn chữ tiếng Việt chưa dịch`, () => {
      none([...untranslated(prose), ...untranslated(names), ...untranslated(MESSAGES[locale])]);
    });
  }
}

describe('tìm kiếm', () => {
  const en = makeI18n('en', PROSE.en);
  const vi = makeI18n('vi', PROSE.vi);

  test('không phân biệt dấu, tìm theo tên, tên gọi khác và id', () => {
    expect(search(vi, 'binh cau')[0]?.title.toLowerCase()).toContain('bình cầu');
    expect(search(vi, 'buret')[0]?.id).toBe('burette');
    expect(search(vi, 'chưng cất').some((h) => h.type === 'setup')).toBe(true);
    expect(search(vi, 'khớp nhám').some((h) => h.type === 'family')).toBe(true);
    expect(search(en, 'burette')[0]?.id).toBe('burette');
    expect(search(en, 'distillation').some((h) => h.type === 'setup')).toBe(true);
    expect(search(en, 'ground glass').some((h) => h.type === 'family')).toBe(true);
    expect(search(en, 'zzzz nothing')).toEqual([]);
  });

  test('chéo ngôn ngữ: gõ tên tiếng Anh khi xem tiếng Việt và ngược lại, tiêu đề theo ngôn ngữ đang xem', () => {
    const a = search(vi, 'condenser');
    expect(a.map((h) => h.id)).toContain('liebig-condenser');
    expect(a.find((h) => h.id === 'liebig-condenser')?.title).toBe(NAMES.vi.apparatus['liebig-condenser'].name);
    const b = search(en, 'sinh han');
    expect(b.map((h) => h.id)).toContain('liebig-condenser');
    expect(b.find((h) => h.id === 'liebig-condenser')?.title).toBe(NAMES.en.apparatus['liebig-condenser'].name);
  });
});
