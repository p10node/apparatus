/**
 * Ghép cấu trúc (src/data, không chữ) với văn bản của một ngôn ngữ thành thứ để hiển thị.
 *
 * Sơ đồ đã gắn chữ được nhớ theo đối tượng văn bản: cùng ngôn ngữ thì cùng một đối tượng Diagram,
 * nên mọi useMemo(assemble(diagram)) phía sau giữ được kết quả. Khung hình của sơ đồ phụ thuộc độ dài
 * ghi chú, tức là phụ thuộc ngôn ngữ, nên mỗi ngôn ngữ có một bản riêng là đúng.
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
  if (!text) throw new Error(`Thiếu văn bản cho bộ lắp "${def.id}"`);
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
