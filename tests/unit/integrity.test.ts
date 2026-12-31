import { describe, expect, test } from 'bun:test';
import { APPARATUS_IDS, getApparatus, isApparatusId } from '../../src/data/apparatus/index.ts';
import { FAMILIES } from '../../src/data/families.ts';
import { LINK_RULES, MATES, kindsOf, matePorts } from '../../src/data/mates.ts';
import { SETUPS } from '../../src/data/setups/index.ts';
import { CATEGORY_ORDER, isCategory, isDomain, isPortKind } from '../../src/data/taxonomy.ts';
import { assemble } from '../../src/engine/assemble.ts';
import { listApparatus, listConnections, validateDiagram } from '../../src/engine/validate.ts';
import { getGlyph } from '../../src/glyphs/index.ts';
import { pairings } from '../../src/lib/compat.ts';

/**
 * Kiểm tra phần cấu trúc (không chữ): registry, glyph, bảng ghép, sơ đồ.
 * Phần chữ của từng ngôn ngữ được kiểm tra ở tests/i18n.test.ts.
 */

/** Gom lỗi thành một danh sách để một lần chạy thấy hết, không dừng ở lỗi đầu tiên. */
const none = (problems: string[]) => expect(problems).toEqual([]);

describe('registry dụng cụ', () => {
  test('mỗi dụng cụ có id kebab-case, nhóm và lĩnh vực hợp lệ', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const d = getApparatus(id)!;
      if (!/^[a-z][a-z0-9-]*$/.test(id)) bad.push(`${id}: id phải là kebab-case`);
      if (!isCategory(d.category)) bad.push(`${id}: nhóm "${d.category}" không tồn tại`);
      if (d.domains.length === 0) bad.push(`${id}: chưa có lĩnh vực`);
      for (const dm of d.domains) if (!isDomain(dm)) bad.push(`${id}: lĩnh vực "${dm}" không tồn tại`);
    }
    none(bad);
  });

  test('mọi nhóm trong thứ tự hiển thị đều có dụng cụ', () => {
    none(CATEGORY_ORDER.filter((c) => !APPARATUS_IDS.some((id) => getApparatus(id)!.category === c)));
  });

  test('id cổng trong một dụng cụ không trùng nhau và thuộc loại đã khai', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const ports = getApparatus(id)!.ports;
      const ids = new Set(ports.map((p) => p.id));
      if (ids.size !== ports.length) bad.push(`${id}: trùng id cổng`);
      for (const p of ports) if (!isPortKind(p.kind)) bad.push(`${id}.${p.id}: loại cổng "${p.kind}" lạ`);
    }
    none(bad);
  });
});

describe('glyph', () => {
  test('mọi dụng cụ đều có hình', () => {
    none(APPARATUS_IDS.filter((id) => !getGlyph(id)));
  });

  test('mọi cổng đều có anchor cùng tên trong hình, nằm trong khung hình', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const g = getGlyph(id);
      if (!g) continue;
      for (const p of getApparatus(id)!.ports) {
        const a = g.anchors[p.id];
        if (!a) {
          bad.push(`${id}.${p.id}: thiếu anchor`);
          continue;
        }
        if (a.x < -1 || a.y < -1 || a.x > g.w + 1 || a.y > g.h + 1) bad.push(`${id}.${p.id}: anchor (${a.x}, ${a.y}) nằm ngoài khung ${g.w}×${g.h}`);
      }
    }
    none(bad);
  });
});

describe('bảng ghép cổng', () => {
  test('mỗi kiểu nối trong MATES đều có trang mô tả, và ngược lại', () => {
    const inMates = new Set(MATES.map((m) => m.family));
    const described = new Set(FAMILIES.map((f) => f.id));
    none([...inMates].filter((f) => !described.has(f)).map((f) => `thiếu mô tả kiểu nối ${f}`));
    none([...described].filter((f) => !inMates.has(f)).map((f) => `kiểu nối ${f} không có trong MATES`));
  });

  test('mỗi loại cổng trong bảng ghép đều có ít nhất một dụng cụ dùng tới', () => {
    const used = new Set(APPARATUS_IDS.flatMap((id) => getApparatus(id)!.ports.map((p) => p.kind)));
    const bad: string[] = [];
    for (const f of FAMILIES) for (const k of kindsOf(f.id)) if (!used.has(k)) bad.push(`${f.id}: loại cổng "${k}" chưa có dụng cụ nào dùng`);
    none(bad);
  });

  test('dụng cụ trung gian của mối nối mềm có trong registry', () => {
    none(
      Object.values(LINK_RULES)
        .map((r) => r.apparatus)
        .filter((id): id is string => !!id && !isApparatusId(id)),
    );
  });

  test('ghép cổng đối xứng: A ghép B thì B ghép A', () => {
    const ports = APPARATUS_IDS.flatMap((id) => getApparatus(id)!.ports.map((p) => ({ id, p })));
    const bad: string[] = [];
    for (const x of ports) {
      for (const y of ports) {
        const ab = matePorts(x.p, y.p);
        const ba = matePorts(y.p, x.p);
        if (!!ab !== !!ba || ab?.family !== ba?.family) bad.push(`${x.id}.${x.p.id} ↔ ${y.id}.${y.p.id}`);
      }
    }
    none(bad.slice(0, 10));
  });

  test('vài cặp tiêu biểu cho kết quả đúng', () => {
    const fam = (a: string, b: string) => pairings(a, b).filter((p) => !p.sizeMismatch).map((p) => `${p.family}${p.via ? `:${p.via}` : ''}`);
    // Bình cầu 24/29 nhận côn 24/29 của sinh hàn.
    expect(fam('round-bottom-flask', 'liebig-condenser')).toContain('ground-joint');
    // Nhánh nước của sinh hàn không ghép với đầu hút của pipet (khác lớp tương thích).
    expect(fam('liebig-condenser', 'volumetric-pipette')).not.toContain('hose:rubber-tubing');
    // Hai sinh hàn nối tiếp đường nước qua ống mềm.
    expect(fam('liebig-condenser', 'allihn-condenser')).toContain('hose:rubber-tubing');
    // Bình lọc hút nối bơm chân không qua ống mềm.
    expect(fam('filter-flask', 'vacuum-pump')).toContain('hose:rubber-tubing');
    // Kẹp ống nghiệm chỉ kẹp ống nghiệm.
    expect(fam('test-tube-holder', 'test-tube')).toContain('clamp');
    expect(fam('test-tube-holder', 'liebig-condenser')).toEqual([]);
    // Bình cầu đáy tròn nằm trong bếp bọc, không đứng được trên kiềng hay bếp phẳng.
    expect(fam('round-bottom-flask', 'heating-mantle')).toContain('support');
    expect(fam('round-bottom-flask', 'tripod')).toEqual([]);
    expect(fam('round-bottom-flask', 'hot-plate-stirrer')).toEqual([]);
    // Cốc đáy phẳng thì ngược lại.
    expect(fam('beaker', 'hot-plate-stirrer')).toContain('support');
    expect(fam('beaker', 'heating-mantle')).toEqual([]);
    // Giá sắt giữ buret qua kẹp.
    expect(fam('retort-stand', 'burette')).toContain('clamp:clamp');
    // Hai linh kiện điện nối nhau bằng dây.
    expect(fam('battery', 'bulb')).toContain('electrical:connecting-wire');
    // Khớp 14/23 với ổ 24/29: chỉ ghép được nếu có khớp chuyển.
    expect(pairings('thermometer-adapter', 'round-bottom-flask').some((p) => p.sizeMismatch)).toBe(true);
  });
});

describe('bộ lắp', () => {
  test('id không trùng', () => {
    const ids = SETUPS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const s of SETUPS) {
    test(`sơ đồ "${s.id}" hợp lệ: dụng cụ có thật, cổng ghép đúng loại, đúng cỡ, đúng lớp`, () => {
      none(validateDiagram(s.diagram));
    });
  }

  test('sơ đồ nào cũng có kích thước hữu hạn và ít nhất một mối nối', () => {
    const bad: string[] = [];
    for (const s of SETUPS) {
      const { box } = assemble(s.diagram);
      if (![box.x, box.y, box.w, box.h].every(Number.isFinite) || box.w <= 0 || box.h <= 0) bad.push(`${s.id}: khung hình lỗi`);
      if (box.w > 1400 || box.h > 1400) bad.push(`${s.id}: khung hình quá lớn (${box.w}×${box.h})`);
      if (listConnections(s.diagram).length === 0) bad.push(`${s.id}: không có mối nối nào`);
      for (const it of listApparatus(s.diagram)) if (!isApparatusId(it.id)) bad.push(`${s.id}: dụng cụ "${it.id}" không tồn tại`);
    }
    none(bad);
  });

  test('khóa bộ phận trong một sơ đồ không trùng nhau', () => {
    const bad: string[] = [];
    for (const s of SETUPS) {
      const keys = s.diagram.parts.map((p) => p.key);
      if (new Set(keys).size !== keys.length) bad.push(s.id);
    }
    none(bad);
  });

  test('"bộ lắp liên quan" chỉ tới bộ lắp có thật', () => {
    const ids = new Set(SETUPS.map((s) => s.id));
    const bad: string[] = [];
    for (const s of SETUPS) for (const r of s.related ?? []) if (!ids.has(r) || r === s.id) bad.push(`${s.id} → ${r}`);
    none(bad);
  });
});

describe('kiểu nối', () => {
  for (const f of FAMILIES) {
    test(`sơ đồ minh họa "${f.id}" hợp lệ và có mối nối đúng kiểu`, () => {
      none(validateDiagram(f.demo));
      expect(listConnections(f.demo).map((c) => c.family)).toContain(f.id);
    });
  }
});
