/**
 * Bộ công cụ vẽ glyph. Mọi hình dùng chung các lớp CSS trong src/styles/glyph.css:
 *
 *   gl  thủy tinh (nét + nền trong mờ)      ln  nét liền, không nền        th  nét mảnh
 *   hair nét rất mảnh (vạch chia)           fr  phần nhám của khớp          mt  kim loại
 *   rb  cao su                              pc  sứ                          wd  gỗ / bấc
 *   bd  vỏ thiết bị                         pn  mặt thiết bị (sáng)         dk  chi tiết tối
 *   sd  tô đặc màu mực                      ac  tô màu nhấn                 acl nét màu nhấn
 *   lq  chất lỏng (kèm t-water, t-amber...) tx  chữ trên thiết bị
 *
 * Quy ước kích thước (để các glyph lắp khít nhau):
 *   - khớp nhám 24/29: ổ rộng 20 cao 14, côn 15→12 dài 14, cổ ống rộng 16
 *   - khớp nhám 14/23: ổ rộng 14 cao 11, côn 9.5→7.5 dài 11, cổ ống rộng 10
 *   - ống thủy tinh dẫn khí rộng 6; đầu khấc lồng ống mềm rộng 5 dài 12
 */
import { useId } from 'react';
import type { ReactNode } from 'react';
import type { GlyphProps } from '../data/types.ts';

export type P = [number, number];

export const rad = (d: number) => (d * Math.PI) / 180;
/** Làm tròn 2 chữ số để path gọn. */
export const f = (n: number) => +n.toFixed(2);

/** Điểm cách gốc `o` một đoạn `t` theo hướng `deg`, lệch ngang `n` (n > 0 là bên phải khi nhìn theo hướng đi). */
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

/** Khớp âm: tâm miệng tại (x, y), thân ổ chạy theo hướng `deg` (mặc định 90 = xuống). */
export function Socket({ x, y, size = 24, deg = 90 }: { x: number; y: number; size?: JointSize; deg?: number }) {
  const j = JOINT[size];
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${deg - 90})`}>
      <rect className="fr" x={-j.sw / 2} y={0} width={j.sw} height={j.sh} rx={1.5} />
      <line className="ln" x1={-j.sw / 2 - 1} y1={0} x2={j.sw / 2 + 1} y2={0} />
    </g>
  );
}

/** Khớp dương: tâm vai côn tại (x, y), côn thuôn dần theo hướng `deg` (mặc định 90 = xuống). */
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

/** Đầu khấc lồng ống mềm: mọc từ (x, y) theo hướng `deg`, dài `len`. Anchor nên đặt ở đầu mút. */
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
 * Chất lỏng trong bình: tô phần bên trong đường bao `d` từ đáy `y1` lên tới mức `level` (0..1) của khoảng [y0, y1].
 * Vẽ TRƯỚC đường bao để nét thủy tinh nằm trên.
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
  /** Mức bắt đầu (0..1) — dùng khi vẽ lớp chất lỏng nằm trên một lớp khác. */
  base?: number;
  tone?: GlyphProps['tone'];
}) {
  const id = 'c' + useId().replace(/[^a-zA-Z0-9]/g, '');
  if (!level || level <= base) return null;
  // Chất lỏng dâng từ y1 về phía y0 (y0 > y1 nghĩa là bình úp ngược).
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

/** Vạch chia dọc: n vạch từ y0 đến y1 tại hoành độ x, dài `len` (âm thì vẽ sang trái); mỗi `major` vạch có một vạch dài. */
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

/** Vạch chia ngang (cho thước, ray): n vạch từ x0 đến x1 tại tung độ y. */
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

/** Ngọn lửa: chân lửa tại (x, y), cao `h`, ngọn hướng lên. */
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

/** Cọc đấu điện (ổ 4 mm). tone: 'red' (dương), 'black' (âm), 'plain'. Anchor đặt tại tâm. */
export function Term({ x, y, tone = 'plain' }: { x: number; y: number; tone?: 'red' | 'black' | 'plain' }) {
  return (
    <g>
      <circle className={`term term-${tone}`} cx={x} cy={y} r={4} />
      <circle className="sd" cx={x} cy={y} r={1.3} />
    </g>
  );
}

/** Khóa (van) thủy tinh: thân khóa nằm ngang qua ống tại (x, y); `w` là bề rộng ống. */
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

/** Đường bao bình cầu: cổ rộng 2·half từ y = top xuống, bầu tròn tâm (cx, cy) bán kính r. Hở ở miệng. */
export function roundFlask(cx: number, cy: number, r: number, half: number, top: number): string {
  const dy = Math.sqrt(r * r - half * half);
  const yj = f(cy - dy);
  return `M${cx - half},${top} L${cx - half},${yj} A${r},${r} 0 1 0 ${cx + half},${yj} L${cx + half},${top}`;
}

/** Vành miệng loe nhẹ của cổ trơn: tâm (x, y), cổ rộng 2·half. */
export function Rim({ x, y, half }: { x: number; y: number; half: number }) {
  return <path className="ln w2" d={`M${x - half - 2.5},${y} L${x + half + 2.5},${y}`} />;
}

/** Nhãn chữ trên thiết bị. */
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
