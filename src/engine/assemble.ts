/**
 * The assembly engine.
 *
 * Input: a Diagram that declares "which part, which port connects to which port".
 * Output: the position and rotation of every part, and the path of every flexible link.
 *
 * The one rule of a rigid attachment (attach): the two anchors coincide and face each other.
 * The rotation and the translation follow from it, so a new setup only declares relations;
 * no coordinates are worked out by hand.
 */
import type { Diagram, LinkEnd, SetupLink, SetupPart } from '../data/types.ts';
import { getGlyph } from '../glyphs/index.ts';
import type { Glyph } from '../glyphs/index.ts';

export type Pt = [number, number];

export interface WorldAnchor {
  x: number;
  y: number;
  dir: number;
  r?: number;
}

export interface Placed {
  part: SetupPart;
  glyph: Glyph;
  /** Number in the legend (0 if silent). */
  index: number;
  rot: number;
  flip: boolean;
  tx: number;
  ty: number;
  /** The SVG transform attribute. */
  transform: string;
  anchors: Record<string, WorldAnchor>;
  /** Position of the number tag. */
  tag: Pt;
  corners: Pt[];
}

export interface ResolvedLink {
  link: SetupLink;
  a: WorldAnchor;
  b: WorldAnchor;
  /** The main path. */
  d: string;
  /** The points used for the bounding box. */
  pts: Pt[];
  /** Clamp / ring: the boss on the rod and the band around the item. */
  boss?: Pt;
  band?: { x: number; y: number; dir: number; r: number };
  /** Light ray: an arrowhead at the midpoint. */
  arrow?: { x: number; y: number; dir: number };
}

export interface Assembled {
  parts: Placed[];
  byKey: Map<string, Placed>;
  links: ResolvedLink[];
  box: { x: number; y: number; w: number; h: number };
  errors: string[];
}

const D2R = Math.PI / 180;
const unit = (deg: number): Pt => [Math.cos(deg * D2R), Math.sin(deg * D2R)];
const r2 = (n: number) => Math.round(n * 100) / 100;
export const normDeg = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

function makePlaced(part: SetupPart, glyph: Glyph, tx: number, ty: number, rot: number, flip: boolean): Placed {
  const c = Math.cos(rot * D2R);
  const s = Math.sin(rot * D2R);
  const world = (x: number, y: number): Pt => {
    const lx = flip ? glyph.w - x : x;
    return [tx + lx * c - y * s, ty + lx * s + y * c];
  };
  const anchors: Record<string, WorldAnchor> = {};
  for (const [name, a] of Object.entries(glyph.anchors)) {
    const [x, y] = world(a.x, a.y);
    anchors[name] = { x, y, dir: normDeg((flip ? 180 - a.dir : a.dir) + rot), r: a.r };
  }
  const local = glyph.tag ?? [glyph.w + 9, glyph.h / 2];
  const base = world(local[0], local[1]);
  const off = part.tag ?? [0, 0];
  const transform =
    `translate(${r2(tx)} ${r2(ty)})` +
    (rot ? ` rotate(${r2(rot)})` : '') +
    (flip ? ` translate(${glyph.w} 0) scale(-1 1)` : '');
  return {
    part,
    glyph,
    index: 0,
    rot,
    flip,
    tx,
    ty,
    transform,
    anchors,
    tag: [base[0] + off[0], base[1] + off[1]],
    corners: [world(0, 0), world(glyph.w, 0), world(glyph.w, glyph.h), world(0, glyph.h)],
  };
}

const splitRef = (ref: string): [string, string] => {
  const i = ref.indexOf('.');
  return [ref.slice(0, i), ref.slice(i + 1)];
};

// ───────────────────────── Link paths ─────────────────────────

const fmt = (p: Pt) => `${r2(p[0])},${r2(p[1])}`;

/** A polyline with rounded corners. */
export function roundedPolyline(points: Pt[], radius = 6): string {
  const pts = points.filter((p, i) => i === 0 || Math.hypot(p[0] - points[i - 1]![0], p[1] - points[i - 1]![1]) > 0.01);
  if (pts.length < 2) return '';
  let d = `M${fmt(pts[0]!)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i]!;
    const a = pts[i - 1]!;
    const b = pts[i + 1]!;
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]);
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const r = Math.min(radius, la / 2, lb / 2);
    const p1: Pt = [p[0] + ((a[0] - p[0]) / la) * r, p[1] + ((a[1] - p[1]) / la) * r];
    const p2: Pt = [p[0] + ((b[0] - p[0]) / lb) * r, p[1] + ((b[1] - p[1]) / lb) * r];
    d += ` L${fmt(p1)} Q${fmt(p)} ${fmt(p2)}`;
  }
  return `${d} L${fmt(pts[pts.length - 1]!)}`;
}

/** A smooth curve through every point (Catmull-Rom → Bézier). */
export function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${fmt(pts[0]!)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

function hosePath(a: WorldAnchor, b: WorldAnchor, via?: Pt[]): { d: string; pts: Pt[] } {
  const ua = unit(a.dir);
  const ub = unit(b.dir);
  if (via?.length) {
    const pts: Pt[] = [
      [a.x, a.y],
      [a.x + ua[0] * 14, a.y + ua[1] * 14],
      ...via,
      [b.x + ub[0] * 14, b.y + ub[1] * 14],
      [b.x, b.y],
    ];
    return { d: smoothPath(pts), pts };
  }
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  const k = Math.max(18, Math.min(90, dist * 0.45));
  const c1: Pt = [a.x + ua[0] * k, a.y + ua[1] * k];
  const c2: Pt = [b.x + ub[0] * k, b.y + ub[1] * k];
  return { d: `M${fmt([a.x, a.y])} C${fmt(c1)} ${fmt(c2)} ${fmt([b.x, b.y])}`, pts: [[a.x, a.y], c1, c2, [b.x, b.y]] };
}

const isVertical = (dir: number) => Math.abs(Math.sin(dir * D2R)) > 0.7;

function wirePath(link: SetupLink, a: WorldAnchor, b: WorldAnchor): { d: string; pts: Pt[] } {
  const A: Pt = [a.x, a.y];
  const B: Pt = [b.x, b.y];
  let pts: Pt[];
  if (link.via?.length) {
    const raw: Pt[] = [A, ...link.via, B];
    pts = [raw[0]!];
    for (let i = 1; i < raw.length; i++) {
      const p = pts[pts.length - 1]!;
      const q = raw[i]!;
      if (Math.abs(p[0] - q[0]) > 0.5 && Math.abs(p[1] - q[1]) > 0.5) {
        pts.push(link.route === 'hv' ? [q[0], p[1]] : [p[0], q[1]]);
      }
      pts.push(q);
    }
  } else if (link.route === 'straight') {
    pts = [A, B];
  } else if (link.route === 'hv') {
    pts = [A, [B[0], A[1]], B];
  } else if (link.route === 'vh') {
    pts = [A, [A[0], B[1]], B];
  } else {
    // 'u': leave along the terminal's direction for `depth`, then join the two ends with a horizontal / vertical bar.
    const depth = link.depth ?? 22;
    const ua = unit(a.dir);
    const ub = unit(b.dir);
    const A2: Pt = [A[0] + ua[0] * depth, A[1] + ua[1] * depth];
    const B2: Pt = [B[0] + ub[0] * depth, B[1] + ub[1] * depth];
    if (isVertical(a.dir) && isVertical(b.dir)) {
      const down = ua[1] > 0;
      const y = down ? Math.max(A2[1], B2[1]) : Math.min(A2[1], B2[1]);
      pts = [A, [A[0], y], [B[0], y], B];
    } else if (!isVertical(a.dir) && !isVertical(b.dir)) {
      const right = ua[0] > 0;
      const x = right ? Math.max(A2[0], B2[0]) : Math.min(A2[0], B2[0]);
      pts = [A, [x, A[1]], [x, B[1]], B];
    } else if (isVertical(a.dir)) {
      pts = [A, [A[0], B[1]], B];
    } else {
      pts = [A, [B[0], A[1]], B];
    }
  }
  return { d: roundedPolyline(pts, 6), pts };
}

function resolveLink(link: SetupLink, a: WorldAnchor, b: WorldAnchor): ResolvedLink {
  const A: Pt = [a.x, a.y];
  const B: Pt = [b.x, b.y];
  switch (link.kind) {
    case 'hose': {
      const { d, pts } = hosePath(a, b, link.via);
      return { link, a, b, d, pts };
    }
    case 'wire': {
      const { d, pts } = wirePath(link, a, b);
      return { link, a, b, d, pts };
    }
    case 'clamp':
    case 'ring': {
      // a = top of the stand rod; b = the grip zone. The clamp arm is always horizontal, at the height of the grip zone.
      const r = b.r ?? 8;
      const side = b.x >= a.x ? 1 : -1;
      const reach = link.kind === 'ring' ? r + 5 : (r + 3) * Math.abs(Math.cos(b.dir * D2R)) + 3 * Math.abs(Math.sin(b.dir * D2R));
      const boss: Pt = [a.x, b.y];
      const end: Pt = [b.x - side * reach, b.y];
      return {
        link,
        a,
        b,
        d: `M${fmt(boss)} L${fmt(end)}`,
        pts: [boss, end, [b.x + side * reach, b.y - 8], [b.x + side * reach, b.y + 8], [a.x - side * 10, b.y]],
        boss,
        band: { x: b.x, y: b.y, dir: b.dir, r },
      };
    }
    case 'string': {
      const pts: Pt[] = [A, ...(link.via ?? []), B];
      return { link, a, b, d: pts.map((p, i) => `${i ? 'L' : 'M'}${fmt(p)}`).join(' '), pts };
    }
    case 'ray': {
      const pts: Pt[] = [A, ...(link.via ?? []), B];
      const p = pts[Math.max(0, Math.floor((pts.length - 1) / 2))]!;
      const q = pts[Math.max(0, Math.floor((pts.length - 1) / 2)) + 1]!;
      const dir = Math.atan2(q[1] - p[1], q[0] - p[0]) / D2R;
      return {
        link,
        a,
        b,
        d: pts.map((pp, i) => `${i ? 'L' : 'M'}${fmt(pp)}`).join(' '),
        pts,
        arrow: { x: (p[0] + q[0]) / 2, y: (p[1] + q[1]) / 2, dir },
      };
    }
  }
}

// ───────────────────────── Assembly ─────────────────────────

/**
 * Estimated width of a note (diagram units), from the font size of notes in glyph.css.
 * Estimated from the character count: enough to leave room in the view box in every Latin-script language.
 */
export const noteWidth = (text: string | undefined) => (text ?? '').length * 5.4;

export function assemble(diagram: Diagram): Assembled {
  const errors: string[] = [];
  const byKey = new Map<string, Placed>();
  const pending = [...diagram.parts];
  const seen = new Set<string>();
  for (const p of diagram.parts) {
    if (seen.has(p.key)) errors.push(`Duplicate part key: ${p.key}`);
    seen.add(p.key);
  }

  let progress = true;
  while (pending.length && progress) {
    progress = false;
    for (let i = 0; i < pending.length; i++) {
      const part = pending[i]!;
      const glyph = getGlyph(part.apparatus);
      if (!glyph) {
        errors.push(`${part.key}: no glyph for "${part.apparatus}"`);
        pending.splice(i--, 1);
        progress = true;
        continue;
      }
      const flip = !!part.flip;
      if (part.attach) {
        const [tk, tp] = splitRef(part.attach.to);
        if (!seen.has(tk)) {
          errors.push(`${part.key}: attached to a part that does not exist, "${tk}"`);
          pending.splice(i--, 1);
          progress = true;
          continue;
        }
        const target = byKey.get(tk);
        if (!target) continue; // the target is not placed yet: wait for the next pass
        const ta = target.anchors[tp];
        const la = glyph.anchors[part.attach.port];
        if (!ta || !la) {
          errors.push(`${part.key}: no anchor ${!la ? `"${part.attach.port}" on ${part.apparatus}` : `"${tp}" on ${tk}`}`);
          pending.splice(i--, 1);
          progress = true;
          continue;
        }
        const lx = flip ? glyph.w - la.x : la.x;
        const ldir = flip ? 180 - la.dir : la.dir;
        const rot = normDeg(ta.dir + 180 - ldir + (part.attach.turn ?? 0));
        const u = unit(ta.dir);
        const v = unit(ta.dir + 90);
        const gap = part.attach.gap ?? 0;
        const slide = part.attach.slide ?? 0;
        const px = ta.x + u[0] * gap + v[0] * slide;
        const py = ta.y + u[1] * gap + v[1] * slide;
        const c = Math.cos(rot * D2R);
        const s = Math.sin(rot * D2R);
        byKey.set(part.key, makePlaced(part, glyph, px - (lx * c - la.y * s), py - (lx * s + la.y * c), rot, flip));
      } else {
        const at = part.at ?? [0, 0];
        const rot = part.rot ?? 0;
        // Free placement: rotate about the centre of the glyph's box.
        const cx = glyph.w / 2;
        const cy = glyph.h / 2;
        const c = Math.cos(rot * D2R);
        const s = Math.sin(rot * D2R);
        byKey.set(part.key, makePlaced(part, glyph, at[0] + cx - (cx * c - cy * s), at[1] + cy - (cx * s + cy * c), rot, flip));
      }
      pending.splice(i--, 1);
      progress = true;
    }
  }
  for (const p of pending) errors.push(`${p.key}: cannot be placed (circular attachment?)`);

  const parts: Placed[] = [];
  let n = 0;
  for (const p of diagram.parts) {
    const placed = byKey.get(p.key);
    if (!placed) continue;
    placed.index = p.silent ? 0 : ++n;
    parts.push(placed);
  }

  const end = (e: LinkEnd, where: string): WorldAnchor | null => {
    if (typeof e !== 'string') return { x: e.at[0], y: e.at[1], dir: e.dir ?? 0 };
    const [k, a] = splitRef(e);
    const anchor = byKey.get(k)?.anchors[a];
    if (!anchor) errors.push(`${where}: no anchor "${e}"`);
    return anchor ?? null;
  };

  const links: ResolvedLink[] = [];
  (diagram.links ?? []).forEach((link, i) => {
    const a = end(link.from, `link #${i + 1}`);
    const b = end(link.to, `link #${i + 1}`);
    if (a && b) links.push(resolveLink(link, a, b));
  });

  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const grow = (x: number, y: number, m = 0) => {
    x0 = Math.min(x0, x - m);
    y0 = Math.min(y0, y - m);
    x1 = Math.max(x1, x + m);
    y1 = Math.max(y1, y + m);
  };
  for (const p of parts) {
    for (const c of p.corners) grow(c[0], c[1]);
    if (p.index) grow(p.tag[0], p.tag[1], 10);
  }
  for (const l of links) for (const p of l.pts) grow(p[0], p[1], 5);
  for (const note of diagram.notes ?? []) {
    const w = noteWidth(note.text);
    const left = note.align === 'end' ? note.at[0] - w : note.align === 'middle' ? note.at[0] - w / 2 : note.at[0];
    grow(left, note.at[1] - 8);
    grow(left + w, note.at[1] + 5);
    if (note.arrowTo) grow(note.arrowTo[0], note.arrowTo[1], 4);
  }
  if (diagram.bench != null) grow(x0, diagram.bench + 4);
  if (!Number.isFinite(x0)) {
    x0 = 0;
    y0 = 0;
    x1 = 100;
    y1 = 100;
  }
  const pad = 14;
  return {
    parts,
    byKey,
    links,
    errors,
    box: { x: r2(x0 - pad), y: r2(y0 - pad), w: r2(x1 - x0 + pad * 2), h: r2(y1 - y0 + pad * 2) },
  };
}
