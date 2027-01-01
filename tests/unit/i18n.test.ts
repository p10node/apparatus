/**
 * Checks the text of every language: complete, consistent with the structure, the same shape across translations,
 * and cross-language search. Add a language to LOCALES and these tests run for it.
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
import { LLMS_TEXT } from '../../src/llms/text.ts';
import { search } from '../../src/lib/search.ts';
import { fold } from '../../src/lib/text.ts';

const none = (problems: unknown[]) => expect(problems).toEqual([]);

const PROSE = Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l, await loadProse(l)] as const))) as Record<Locale, Prose>;

/** The text of a diagram must match the diagram: every note present, roles only for parts that exist, link notes only for links that exist. */
function diagramTextProblems(where: string, diagram: Diagram, text: DiagramText): string[] {
  const bad: string[] = [];
  const notes = diagram.notes ?? [];
  const keys = new Set(diagram.parts.map((p) => p.key));
  if ((text.notes ?? []).length !== notes.length) bad.push(`${where}: ${(text.notes ?? []).length} notes, the diagram has ${notes.length}`);
  for (const k of Object.keys(text.roles ?? {})) if (!keys.has(k)) bad.push(`${where}: role for an unknown part "${k}"`);
  const nLinks = diagram.links?.length ?? 0;
  for (const k of Object.keys(text.links ?? {})) {
    const i = Number(k);
    if (!Number.isInteger(i) || i < 0 || i >= nLinks) bad.push(`${where}: note for an unknown link "${k}"`);
  }
  return bad;
}

describe('language-aware paths', () => {
  test('the default language is English, without a prefix; every URL ends in /', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(localePath('en', '/apparatus/beaker')).toBe('/apparatus/beaker/');
    expect(localePath('en', '/apparatus/beaker/')).toBe('/apparatus/beaker/');
    expect(localePath('en', '/')).toBe('/');
  });

  test('other languages have a prefix, which splits off and joins back, keeping ?query and #hash', () => {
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
    // A path that looks like a language code but is not one: it belongs to the default language.
    expect(splitLocale('/via/').locale).toBe(DEFAULT_LOCALE);
    expect(splitLocale('/xx/apparatus/')).toEqual({ locale: DEFAULT_LOCALE, rest: '/xx/apparatus/', explicit: false });
  });

  test('every language has display info, and its secondary name points to a real language', () => {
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

  describe(`[${locale}] names`, () => {
    test('every item of apparatus has a name, and a label for exactly its ports', () => {
      const bad: string[] = [];
      const table = names.apparatus as Record<string, (typeof names.apparatus)[keyof typeof names.apparatus] | undefined>;
      for (const id of APPARATUS_IDS) {
        const e = table[id];
        if (!e?.name.trim()) {
          bad.push(`${id}: no name`);
          continue;
        }
        const ports = getApparatus(id)!.ports.map((p) => p.id);
        for (const p of ports) if (!e.ports[p]?.trim()) bad.push(`${id}.${p}: no port label`);
        for (const p of Object.keys(e.ports)) if (!ports.includes(p)) bad.push(`${id}.${p}: label for a port that does not exist`);
      }
      for (const id of Object.keys(table)) if (!isApparatusId(id)) bad.push(`orphan name: ${id}`);
      none(bad);
    });

    test('apparatus names are unique', () => {
      const seen = new Map<string, string>();
      const bad: string[] = [];
      for (const id of APPARATUS_IDS) {
        const key = fold(names.apparatus[id].name);
        if (seen.has(key)) bad.push(`${id} has the same name as ${seen.get(key)}`);
        seen.set(key, id);
      }
      none(bad);
    });

    test('every setup and connection type has a name, and there are no extras', () => {
      const setupIds = new Set(SETUPS.map((s) => s.id));
      none([
        ...SETUPS.filter((s) => !names.setups[s.id]?.trim()).map((s) => `setup ${s.id}: no name`),
        ...Object.keys(names.setups).filter((id) => !setupIds.has(id)).map((id) => `orphan setup name: ${id}`),
        ...FAMILIES.filter((f) => !names.families[f.id]?.trim()).map((f) => `connection type ${f.id}: no name`),
      ]);
    });
  });

  describe(`[${locale}] prose`, () => {
    test('every item of apparatus has all the required sections', () => {
      const bad: string[] = [];
      for (const id of APPARATUS_IDS) {
        const c = prose.apparatus[id];
        if (!c) {
          bad.push(`${id}: no content`);
          continue;
        }
        if (c.summary.trim().length < 30) bad.push(`${id}: summary too short`);
        if (c.uses.length < 2) bad.push(`${id}: needs at least 2 uses`);
        if (c.howTo.length < 3) bad.push(`${id}: needs at least 3 steps of use`);
        if (c.cautions.length < 2) bad.push(`${id}: needs at least 2 cautions`);
      }
      none(bad);
    });

    test('no orphan content, and "often used with" points to real apparatus', () => {
      const bad: string[] = Object.keys(prose.apparatus)
        .filter((id) => !isApparatusId(id))
        .map((id) => `orphan content: ${id}`);
      for (const id of APPARATUS_IDS) {
        for (const pair of prose.apparatus[id]?.pairsWith ?? []) {
          if (!isApparatusId(pair.id)) bad.push(`${id} → "${pair.id}" does not exist`);
          if (pair.id === id) bad.push(`${id} points to itself`);
        }
      }
      none(bad);
    });

    test('every setup has all its text, and the text matches the diagram', () => {
      const bad: string[] = [];
      for (const s of SETUPS) {
        const t = prose.setups[s.id];
        if (!t) {
          bad.push(`${s.id}: no content`);
          continue;
        }
        if (t.assembly.length < 2) bad.push(`${s.id}: no assembly order`);
        if (t.procedure.length < 3) bad.push(`${s.id}: no procedure steps`);
        if (t.cautions.length < 2) bad.push(`${s.id}: no cautions`);
        if (t.principle.trim().length < 60) bad.push(`${s.id}: principle too short`);
        bad.push(...diagramTextProblems(s.id, s.diagram, t));
      }
      const ids = new Set(SETUPS.map((s) => s.id));
      bad.push(...Object.keys(prose.setups).filter((id) => !ids.has(id)).map((id) => `orphan setup content: ${id}`));
      none(bad);
    });

    test('every connection type has all its text, and the text matches the demo diagram', () => {
      const bad: string[] = [];
      for (const f of FAMILIES) {
        const t = prose.families[f.id];
        if (!t) {
          bad.push(`${f.id}: no content`);
          continue;
        }
        if (t.howTo.length < 2) bad.push(`${f.id}: no how-to`);
        if (!t.dos.length || !t.donts.length) bad.push(`${f.id}: no "do" or "do not" list`);
        bad.push(...diagramTextProblems(f.id, f.demo, t));
      }
      none(bad);
    });

    test('localized diagrams have a finite, reasonable view box', () => {
      const t = makeI18n(locale, prose);
      const bad: string[] = [];
      const diagrams = [
        ...SETUPS.map((s) => [s.id, t.setup(s).diagram] as const),
        ...FAMILIES.map((f) => [f.id, t.family(f).demo] as const),
      ];
      for (const [id, d] of diagrams) {
        if ((d.notes ?? []).some((n) => !n.text?.trim())) bad.push(`${id}: a note has no text`);
        const { box } = assemble(d);
        if (![box.x, box.y, box.w, box.h].every(Number.isFinite) || box.w <= 0 || box.h <= 0) bad.push(`${id}: broken view box`);
        if (box.w > 1400 || box.h > 1400) bad.push(`${id}: view box too large (${box.w}×${box.h})`);
      }
      none(bad);
    });

    test('the safety page has every section', () => {
      const s = prose.safety;
      expect(s.before.length).toBeGreaterThan(2);
      expect(s.after.length).toBeGreaterThan(2);
      expect(s.incidents.length).toBeGreaterThan(2);
      expect(s.emergency.trim().length).toBeGreaterThan(0);
    });
  });

  if (locale !== DEFAULT_LOCALE) {
    describe(`[${locale}] matches the ${DEFAULT_LOCALE} edition`, () => {
      test('prose has the same shape (same sections, same number of lines, ids unchanged)', () => {
        none(compareShape(PROSE[DEFAULT_LOCALE], prose));
      });
      test('names have the same shape', () => {
        none(compareShape(NAMES[DEFAULT_LOCALE], names));
      });
      test('interface text has the same shape', () => {
        none(compareShape(MESSAGES[DEFAULT_LOCALE], MESSAGES[locale]));
      });
      test('the text of the Markdown files has the same shape', () => {
        none(compareShape(LLMS_TEXT[DEFAULT_LOCALE], LLMS_TEXT[locale]));
      });
    });
  }

  test(`[${locale}] each footer sentence with a link has its placeholder exactly once`, () => {
    const { contact, source, llms } = MESSAGES[locale].layout;
    expect(contact.split('{email}')).toHaveLength(2);
    expect(source.split('{repo}')).toHaveLength(2);
    expect(llms.split('{file}')).toHaveLength(2);
  });

  if (locale !== 'vi') {
    test(`[${locale}] no untranslated Vietnamese left`, () => {
      none([...untranslated(prose), ...untranslated(names), ...untranslated(MESSAGES[locale]), ...untranslated(LLMS_TEXT[locale])]);
    });
  }
}

describe('search', () => {
  const en = makeI18n('en', PROSE.en);
  const vi = makeI18n('vi', PROSE.vi);

  test('ignores diacritics; searches names, aliases and ids', () => {
    expect(search(vi, 'binh cau')[0]?.title.toLowerCase()).toContain('bình cầu');
    expect(search(vi, 'buret')[0]?.id).toBe('burette');
    expect(search(vi, 'chưng cất').some((h) => h.type === 'setup')).toBe(true);
    expect(search(vi, 'khớp nhám').some((h) => h.type === 'family')).toBe(true);
    expect(search(en, 'burette')[0]?.id).toBe('burette');
    expect(search(en, 'distillation').some((h) => h.type === 'setup')).toBe(true);
    expect(search(en, 'ground glass').some((h) => h.type === 'family')).toBe(true);
    expect(search(en, 'zzzz nothing')).toEqual([]);
  });

  test('cross-language: an English name while reading Vietnamese and the reverse; titles in the language being read', () => {
    const a = search(vi, 'condenser');
    expect(a.map((h) => h.id)).toContain('liebig-condenser');
    expect(a.find((h) => h.id === 'liebig-condenser')?.title).toBe(NAMES.vi.apparatus['liebig-condenser'].name);
    const b = search(en, 'sinh han');
    expect(b.map((h) => h.id)).toContain('liebig-condenser');
    expect(b.find((h) => h.id === 'liebig-condenser')?.title).toBe(NAMES.en.apparatus['liebig-condenser'].name);
  });
});
