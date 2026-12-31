/**
 * Joins structure (src/data, no text) with the text of one language into what is displayed.
 *
 * A localized diagram is memoized by its text object: same language, same Diagram object,
 * so every useMemo(assemble(diagram)) downstream keeps its result. The view box of a diagram depends on the length
 * of its notes, that is, on the language, so one copy per language is right.
 */
import type { Diagram, FamilyDef, SetupDef } from '../data/types.ts';
import type { DiagramText, FamilyText, Prose, SetupText } from './types.ts';

const diagrams = new WeakMap<DiagramText, Diagram>();

export function localizeDiagram(diagram: Diagram, text: DiagramText | undefined): Diagram {
  if (!text) return diagram;
  const hit = diagrams.get(text);
  if (hit) return hit;
  const out: Diagram = {
    ...diagram,
    parts: diagram.parts.map((p) => {
      const role = text.roles?.[p.key];
      return role ? { ...p, role } : p;
    }),
    links: diagram.links?.map((l, i) => {
      const note = text.links?.[String(i)];
      return note ? { ...l, note } : l;
    }),
    notes: diagram.notes?.map((n, i) => {
      const t = text.notes?.[i];
      return t ? { ...n, text: t } : n;
    }),
  };
  diagrams.set(text, out);
  return out;
}

export interface SetupView extends SetupDef {
  text: SetupText;
}

export interface FamilyView extends FamilyDef {
  text: FamilyText;
}

const setupViews = new WeakMap<SetupText, SetupView>();
const familyViews = new WeakMap<FamilyText, FamilyView>();

export function setupView(def: SetupDef, prose: Prose): SetupView {
  const text = prose.setups[def.id];
  if (!text) throw new Error(`No text for setup "${def.id}"`);
  let v = setupViews.get(text);
  if (!v) {
    v = { ...def, diagram: localizeDiagram(def.diagram, text), text };
    setupViews.set(text, v);
  }
  return v;
}

export function familyView(def: FamilyDef, prose: Prose): FamilyView {
  const text = prose.families[def.id];
  let v = familyViews.get(text);
  if (!v) {
    v = { ...def, demo: localizeDiagram(def.demo, text), text };
    familyViews.set(text, v);
  }
  return v;
}
