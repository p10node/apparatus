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
 * Checks the structure (no text): registry, glyphs, mate table, diagrams.
 * The text of each language is checked in tests/unit/i18n.test.ts.
 */

/** Collects errors into one list, so that one run shows them all instead of stopping at the first. */
const none = (problems: string[]) => expect(problems).toEqual([]);

describe('apparatus registry', () => {
  test('every item has a kebab-case id, a valid category and valid domains', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const d = getApparatus(id)!;
      if (!/^[a-z][a-z0-9-]*$/.test(id)) bad.push(`${id}: the id must be kebab-case`);
      if (!isCategory(d.category)) bad.push(`${id}: category "${d.category}" does not exist`);
      if (d.domains.length === 0) bad.push(`${id}: no domain`);
      for (const dm of d.domains) if (!isDomain(dm)) bad.push(`${id}: domain "${dm}" does not exist`);
    }
    none(bad);
  });

  test('every category in the display order has apparatus', () => {
    none(CATEGORY_ORDER.filter((c) => !APPARATUS_IDS.some((id) => getApparatus(id)!.category === c)));
  });

  test('port ids within an item are unique, and their kinds are declared', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const ports = getApparatus(id)!.ports;
      const ids = new Set(ports.map((p) => p.id));
      if (ids.size !== ports.length) bad.push(`${id}: duplicate port id`);
      for (const p of ports) if (!isPortKind(p.kind)) bad.push(`${id}.${p.id}: unknown port kind "${p.kind}"`);
    }
    none(bad);
  });

  // The structure holds no text. A size is shown as it is, in every language, and compared between two ports:
  // a label put there by mistake shows up untranslated and can make two ports look mismatched.
  test('a port size is a ground-joint size such as 24/29, never a label', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      for (const p of getApparatus(id)!.ports) if (p.size !== undefined && !/^\d+\/\d+$/.test(p.size)) bad.push(`${id}.${p.id}: size "${p.size}"`);
    }
    none(bad);
  });
});

describe('glyph', () => {
  test('every item of apparatus has a drawing', () => {
    none(APPARATUS_IDS.filter((id) => !getGlyph(id)));
  });

  test('every port has an anchor of the same name in the drawing, inside its box', () => {
    const bad: string[] = [];
    for (const id of APPARATUS_IDS) {
      const g = getGlyph(id);
      if (!g) continue;
      for (const p of getApparatus(id)!.ports) {
        const a = g.anchors[p.id];
        if (!a) {
          bad.push(`${id}.${p.id}: no anchor`);
          continue;
        }
        if (a.x < -1 || a.y < -1 || a.x > g.w + 1 || a.y > g.h + 1) bad.push(`${id}.${p.id}: anchor (${a.x}, ${a.y}) lies outside the ${g.w}×${g.h} box`);
      }
    }
    none(bad);
  });
});

describe('port mate table', () => {
  test('every connection type in MATES has a description page, and the reverse', () => {
    const inMates = new Set(MATES.map((m) => m.family));
    const described = new Set(FAMILIES.map((f) => f.id));
    none([...inMates].filter((f) => !described.has(f)).map((f) => `no description for connection type ${f}`));
    none([...described].filter((f) => !inMates.has(f)).map((f) => `connection type ${f} is not in MATES`));
  });

  test('every port kind in the mate table is used by at least one item of apparatus', () => {
    const used = new Set(APPARATUS_IDS.flatMap((id) => getApparatus(id)!.ports.map((p) => p.kind)));
    const bad: string[] = [];
    for (const f of FAMILIES) for (const k of kindsOf(f.id)) if (!used.has(k)) bad.push(`${f.id}: no apparatus uses port kind "${k}"`);
    none(bad);
  });

  test('the intermediate apparatus of flexible links is in the registry', () => {
    none(
      Object.values(LINK_RULES)
        .map((r) => r.apparatus)
        .filter((id): id is string => !!id && !isApparatusId(id)),
    );
  });

  test('mating is symmetric: if A mates with B, B mates with A', () => {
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

  test('a few typical pairs give the right answer', () => {
    const fam = (a: string, b: string) => pairings(a, b).filter((p) => !p.sizeMismatch).map((p) => `${p.family}${p.via ? `:${p.via}` : ''}`);
    // A 24/29 round-bottom flask takes the 24/29 cone of a condenser.
    expect(fam('round-bottom-flask', 'liebig-condenser')).toContain('ground-joint');
    // The water arm of a condenser does not mate with the suction end of a pipette (different fit class).
    expect(fam('liebig-condenser', 'volumetric-pipette')).not.toContain('hose:rubber-tubing');
    // Two condensers in series, their water line joined by a hose.
    expect(fam('liebig-condenser', 'allihn-condenser')).toContain('hose:rubber-tubing');
    // A filter flask connects to a vacuum pump through a hose.
    expect(fam('filter-flask', 'vacuum-pump')).toContain('hose:rubber-tubing');
    // A test-tube holder only holds test tubes.
    expect(fam('test-tube-holder', 'test-tube')).toContain('clamp');
    expect(fam('test-tube-holder', 'liebig-condenser')).toEqual([]);
    // A round-bottom flask sits in a heating mantle; it cannot stand on a tripod or a flat hotplate.
    expect(fam('round-bottom-flask', 'heating-mantle')).toContain('support');
    expect(fam('round-bottom-flask', 'tripod')).toEqual([]);
    expect(fam('round-bottom-flask', 'hot-plate-stirrer')).toEqual([]);
    // A flat-bottomed beaker is the other way round.
    expect(fam('beaker', 'hot-plate-stirrer')).toContain('support');
    expect(fam('beaker', 'heating-mantle')).toEqual([]);
    // A retort stand holds a burette through a clamp.
    expect(fam('retort-stand', 'burette')).toContain('clamp:clamp');
    // Two electrical components are joined by a wire.
    expect(fam('battery', 'bulb')).toContain('electrical:connecting-wire');
    // A 14/23 cone and a 24/29 socket: they only mate with a reducing adapter.
    expect(pairings('thermometer-adapter', 'round-bottom-flask').some((p) => p.sizeMismatch)).toBe(true);
  });
});

describe('setups', () => {
  test('ids are unique', () => {
    const ids = SETUPS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const s of SETUPS) {
    test(`diagram "${s.id}" is valid: real apparatus, ports mated by kind, size and fit class`, () => {
      none(validateDiagram(s.diagram));
    });
  }

  test('every diagram has a finite size and at least one connection', () => {
    const bad: string[] = [];
    for (const s of SETUPS) {
      const { box } = assemble(s.diagram);
      if (![box.x, box.y, box.w, box.h].every(Number.isFinite) || box.w <= 0 || box.h <= 0) bad.push(`${s.id}: broken view box`);
      if (box.w > 1400 || box.h > 1400) bad.push(`${s.id}: view box too large (${box.w}×${box.h})`);
      if (listConnections(s.diagram).length === 0) bad.push(`${s.id}: no connection`);
      for (const it of listApparatus(s.diagram)) if (!isApparatusId(it.id)) bad.push(`${s.id}: apparatus "${it.id}" does not exist`);
    }
    none(bad);
  });

  test('part keys within a diagram are unique', () => {
    const bad: string[] = [];
    for (const s of SETUPS) {
      const keys = s.diagram.parts.map((p) => p.key);
      if (new Set(keys).size !== keys.length) bad.push(s.id);
    }
    none(bad);
  });

  test('"related setups" point to real setups', () => {
    const ids = new Set(SETUPS.map((s) => s.id));
    const bad: string[] = [];
    for (const s of SETUPS) for (const r of s.related ?? []) if (!ids.has(r) || r === s.id) bad.push(`${s.id} → ${r}`);
    none(bad);
  });
});

describe('connection types', () => {
  for (const f of FAMILIES) {
    test(`demo diagram "${f.id}" is valid and has a connection of its type`, () => {
      none(validateDiagram(f.demo));
      expect(listConnections(f.demo).map((c) => c.family)).toContain(f.id);
    });
  }
});
