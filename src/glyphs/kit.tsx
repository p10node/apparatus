/**
 * Drawing kit for glyphs. Every drawing shares the CSS classes in src/styles/glyph.css:
 *
 *   gl  glass (stroke + faint fill)          ln  solid stroke, no fill      th  thin stroke
 *   hair very thin stroke (graduations)      fr  ground part of a joint     mt  metal
 *   rb  rubber                               pc  porcelain                  wd  wood / cork
 *   bd  equipment casing                     pn  equipment face (light)     dk  dark detail
 *   sd  solid fill, ink colour               ac  accent fill                acl accent stroke
 *   lq  liquid (with t-water, t-amber…)      tx  lettering on equipment
 *
 * Size conventions (so that glyphs fit each other exactly):
 *   - 24/29 ground joint: socket 20 wide, 14 high; cone 15→12, 14 long; tube neck 16 wide
 *   - 14/23 ground joint: socket 14 wide, 11 high; cone 9.5→7.5, 11 long; tube neck 10 wide
 *   - glass gas tube 6 wide; hose barb 5 wide, 12 long
 */
import { useId } from 'react';
import type { ReactNode } from 'react';
import type { GlyphProps } from '../data/types.ts';

export type P = [number, number];

export const rad = (d: number) => (d * Math.PI) / 180;
/** Rounds to 2 decimals, to keep paths short. */
export const f = (n: number) => +n.toFixed(2);

/** The point at distance `t` from origin `o` in direction `deg`, offset sideways by `n` (n > 0 is to the right when facing that way). */
export const along = (o: P, deg: number, t: number, n = 0): P => [
  o[0] + t * Math.cos(rad(deg)) - n * Math.sin(rad(deg)),
  o[1] + t * Math.sin(rad(deg)) + n * Math.cos(rad(deg)),
];

export const pt = (p: P) => `${f(p[0])},${f(p[1])}`;
export const poly = (...ps: P[]) => ps.map(pt).join(' ');
/** 'M a L b L c ...' */
export const line = (...ps: P[]) => ps.map((p, i) => `${i ? 'L' : 'M'}${pt(p)}`).join(' ');

export const JOINT = {
  24: { sw: 20, sh: 14, nw: 16, ct: 15, cb: 12, ch: 14 },
  14: { sw: 14, sh: 11, nw: 10, ct: 9.5, cb: 7.5, ch: 11 },
} as const;
export type JointSize = keyof typeof JOINT;

/** Socket: mouth centred at (x, y), the socket body runs in direction `deg` (default 90 = down). */
export function Socket({ x, y, size = 24, deg = 90 }: { x: number; y: number; size?: JointSize; deg?: number }) {
  const j = JOINT[size];
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${deg - 90})`}>
      <rect className="fr" x={-j.sw / 2} y={0} width={j.sw} height={j.sh} rx={1.5} />
      <line className="ln" x1={-j.sw / 2 - 1} y1={0} x2={j.sw / 2 + 1} y2={0} />
    </g>
  );
}

/** Cone: shoulder centred at (x, y), tapering in direction `deg` (default 90 = down). */
export function Cone({ x, y, size = 24, deg = 90 }: { x: number; y: number; size?: JointSize; deg?: number }) {
  const j = JOINT[size];
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${deg - 90})`}>
      <polygon
        className="fr"
        points={poly([-j.ct / 2, 0], [j.ct / 2, 0], [j.cb / 2, j.ch], [-j.cb / 2, j.ch])}
      />
    </g>
  );
}

/** Hose barb: grows from (x, y) in direction `deg`, `len` long. Put the anchor at its tip. */
export function Barb({ x, y, deg, len = 12 }: { x: number; y: number; deg: number; len?: number }) {
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${deg})`}>
      <rect className="gl" x={0} y={-2.5} width={len} height={5} />
      <line className="th" x1={len - 6} y1={-3.6} x2={len - 6} y2={3.6} />
      <line className="th" x1={len - 2.5} y1={-3.6} x2={len - 2.5} y2={3.6} />
    </g>
  );
}

/**
 * Liquid in a vessel: fills the inside of outline `d` from the bottom `y1` up to `level` (0..1) of the span [y0, y1].
 * Draw it BEFORE the outline, so that the glass stroke lies on top.
 */
export function Liquid({
  d,
  y0,
  y1,
  level,
  base = 0,
  tone = 'water',
}: {
  d: string;
  y0: number;
  y1: number;
  level?: number;
  /** Starting level (0..1): for drawing one layer of liquid on top of another. */
  base?: number;
  tone?: GlyphProps['tone'];
}) {
  const id = 'c' + useId().replace(/[^a-zA-Z0-9]/g, '');
  if (!level || level <= base) return null;
  // The liquid rises from y1 towards y0 (y0 > y1 means the vessel is upside down).
  const at = (t: number) => y1 - (y1 - y0) * Math.max(0, Math.min(1, t));
  const edge = at(level);
  const from = at(base);
  const top = Math.min(edge, from);
  const bottom = Math.max(edge, from);
  const closed = base === 0;
  return (
    <>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect
          className={`lq t-${tone}`}
          x={-500}
          y={top - (closed && y0 > y1 ? 2 : 0)}
          width={1000}
          height={bottom - top + (closed ? 2 : 0)}
        />
        <line className="men" x1={-500} y1={edge} x2={500} y2={edge} />
      </g>
    </>
  );
}

/** Vertical graduations: n marks from y0 to y1 at abscissa x, `len` long (negative draws to the left); every `major`-th mark is long. */
export function Ticks({
  x,
  y0,
  y1,
  n,
  len = 5,
  major = 5,
}: {
  x: number;
  y0: number;
  y1: number;
  n: number;
  len?: number;
  major?: number;
}) {
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const y = y0 + ((y1 - y0) * i) / Math.max(1, n - 1);
    const l = i % major === 0 ? len * 1.7 : len;
    out.push(<line key={i} className="hair" x1={x} y1={f(y)} x2={x + l} y2={f(y)} />);
  }
  return <>{out}</>;
}

/** Horizontal graduations (rulers, rails): n marks from x0 to x1 at ordinate y. */
export function TicksH({
  y,
  x0,
  x1,
  n,
  len = 5,
  major = 5,
}: {
  y: number;
  x0: number;
  x1: number;
  n: number;
  len?: number;
  major?: number;
}) {
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1);
    const l = i % major === 0 ? len * 1.7 : len;
    out.push(<line key={i} className="hair" x1={f(x)} y1={y} x2={f(x)} y2={y + l} />);
  }
  return <>{out}</>;
}

/** Flame: its foot at (x, y), `h` high, pointing up. */
export function Flame({ x, y, h = 30, w = 14 }: { x: number; y: number; h?: number; w?: number }) {
  const a = w / 2;
  return (
    <g>
      <path
        className="fl1"
        d={`M${x - a},${y} C${x - a * 1.25},${y - h * 0.45} ${x - a * 0.2},${y - h * 0.6} ${x},${y - h} C${x + a * 0.2},${y - h * 0.6} ${x + a * 1.25},${y - h * 0.45} ${x + a},${y} Z`}
      />
      <path
        className="fl2"
        d={`M${x - a * 0.5},${y} C${x - a * 0.6},${y - h * 0.3} ${x - a * 0.1},${y - h * 0.38} ${x},${y - h * 0.55} C${x + a * 0.1},${y - h * 0.38} ${x + a * 0.6},${y - h * 0.3} ${x + a * 0.5},${y} Z`}
      />
    </g>
  );
}

/** Electrical terminal (4 mm socket). tone: 'red' (positive), 'black' (negative), 'plain'. The anchor goes at its centre. */
export function Term({ x, y, tone = 'plain' }: { x: number; y: number; tone?: 'red' | 'black' | 'plain' }) {
  return (
    <g>
      <circle className={`term term-${tone}`} cx={x} cy={y} r={4} />
      <circle className="sd" cx={x} cy={y} r={1.3} />
    </g>
  );
}

/** Glass stopcock: its body lies across the tube at (x, y); `w` is the width of the tube. */
export function Stopcock({ x, y, w = 8, side = 1 }: { x: number; y: number; w?: number; side?: 1 | -1 }) {
  return (
    <g>
      <rect className="fr" x={x - w / 2 - 3} y={y - 4} width={w + 6} height={8} rx={1.5} />
      <rect className="dk" x={x + side * (w / 2 + 3) - (side < 0 ? 9 : 0)} y={y - 1.8} width={9} height={3.6} />
      <rect
        className="dk"
        x={x + side * (w / 2 + 12) - 2}
        y={y - 7}
        width={4}
        height={14}
        rx={1.5}
      />
    </g>
  );
}

/** Outline of a round flask: a neck 2·half wide from y = top down, a round bulb centred at (cx, cy) with radius r. Open at the mouth. */
export function roundFlask(cx: number, cy: number, r: number, half: number, top: number): string {
  const dy = Math.sqrt(r * r - half * half);
  const yj = f(cy - dy);
  return `M${cx - half},${top} L${cx - half},${yj} A${r},${r} 0 1 0 ${cx + half},${yj} L${cx + half},${top}`;
}

/** Slightly flared rim of a plain neck: centre (x, y), neck 2·half wide. */
export function Rim({ x, y, half }: { x: number; y: number; half: number }) {
  return <path className="ln w2" d={`M${x - half - 2.5},${y} L${x + half + 2.5},${y}`} />;
}

/** A text label on equipment. */
export function Txt({
  x,
  y,
  children,
  size = 9,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  return (
    <text className="tx" x={x} y={y} fontSize={size} textAnchor={anchor} dominantBaseline="central">
      {children}
    </text>
  );
}
