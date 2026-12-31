/** Hand tools, measurement, biology, large equipment and safety. */
import { useId } from 'react';
import type { ReactNode } from 'react';
import type { GlyphSet } from './types.ts';
import { Barb, Liquid, Ticks, TicksH, Txt, along, f, poly, roundFlask } from './kit.tsx';
import type { P } from './kit.tsx';

/** Fills the intersection of an outline (optionally transformed) with its children; the children are in world coordinates. */
function Clip({ d, tf, children }: { d: string; tf?: string; children: ReactNode }) {
  const id = 'k' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <>
      <clipPath id={id}>
        <path d={d} transform={tf} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

const MANO = 'M2,12 L12,12 Q22,12 22,30 L22,118 A18,18 0 0 0 58,118 L58,34 L50,34 L50,118 A10,10 0 0 1 30,118 L30,30 Q30,20 12,20 L2,20 Z';
const HYDRO =
  'M5.5,2 L5.5,98 Q5.5,104 2,110 L2,140 Q2,148 5,152 L5,160 Q5,168 8,168 Q11,168 11,160 L11,152 Q14,148 14,140 L14,110 Q10.5,104 10.5,98 L10.5,2 Z';
const CALIN = 'M16,26 L16,92 Q16,100 24,100 L76,100 Q84,100 84,92 L84,26';

/** Radial graduations (a dial face). */
function Radial({ cx, cy, r0, r1, n }: { cx: number; cy: number; r0: number; r1: number; n: number }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n;
    const p = along([cx, cy], a, r0);
    const q = along([cx, cy], a, r1);
    out.push(<line key={i} className="hair" x1={f(p[0])} y1={f(p[1])} x2={f(q[0])} y2={f(q[1])} />);
  }
  return <>{out}</>;
}

/** One glove (fingers up, thumb on the right), in a local frame about 62 wide. */
function Glove() {
  return (
    <>
      <path
        className="pn"
        d="M3,72 L3,46 Q3,38 7.5,38 Q12,38 12,46 L12,58 L14,58 L14,32 Q14,26 18.5,26 Q23,26 23,32 L23,58 L25,58 L25,26 Q25,20 29.5,20 Q34,20 34,26 L34,58 L36,58 L36,32 Q36,26 40.5,26 Q45,26 45,32 L45,60 L50,48 Q53,42 58,44 Q62,47 59,53 L52,74 L52,88 L2,88 Z"
      />
      <path className="hair" d="M12.5,58 Q13,66 18,68 M23.5,58 Q24,68 30,70 M34.5,58 Q35,68 41,70" />
      <rect className="pn" x={0} y={86} width={54} height={20} rx={4} />
      <path className="hair" d="M4,94 L50,94" />
    </>
  );
}

/** One half of a pair of scissors: the blade from tip `tip` through pivot `p`, the finger loop on the far side. */
function ScissorHalf({ tip, p }: { tip: P; p: P }) {
  const deg = (Math.atan2(tip[1] - p[1], tip[0] - p[0]) * 180) / Math.PI;
  const ring = along(p, deg, -36);
  return (
    <>
      <polygon
        className="mt"
        points={poly(tip, along(p, deg, 0, 3.5), along(p, deg, -16, 3), along(p, deg, -16, -3), along(p, deg, 0, -3.5))}
      />
      <circle className="ln w2" cx={f(ring[0])} cy={f(ring[1])} r={8} />
    </>
  );
}

export const misc: GlyphSet = {
  // ───────────────────────── Hand tools ─────────────────────────

  'glass-rod': {
    w: 150,
    h: 10,
    anchors: {},
    Draw: () => (
      <>
        <rect className="gl" x={2} y={2} width={146} height={6} rx={3} />
        <path className="hair" d="M8,4.2 L142,4.2" />
      </>
    ),
  },

  spatula: {
    w: 160,
    h: 18,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={28} y={7.2} width={96} height={3.6} rx={1.8} />
        <path className="mt" d="M30,9 L30,5 Q30,3 28,3 L6,3 Q3,3 3,6 L3,12 Q3,15 6,15 L28,15 Q30,15 30,13 Z" />
        <path className="mt" d="M122,9 L132,3 Q146,2 156,9 Q146,16 132,15 Z" />
        <path className="hair" d="M134,6.5 Q146,7 152,9" />
      </>
    ),
  },

  'mortar-pestle': {
    w: 110,
    h: 92,
    anchors: {},
    Draw: () => {
      const o: P = [52, 66];
      const d = -58;
      return (
        <>
          <polygon className="pc" points={poly(along(o, d, 0, -5), along(o, d, 56, -5), along(o, d, 56, 5), along(o, d, 0, 5))} />
          <polygon className="pc" points={poly(along(o, d, 54, -9), along(o, d, 70, -9), along(o, d, 70, 9), along(o, d, 54, 9))} />
          <path className="pc" d="M8,40 L102,40 Q102,84 55,84 Q8,84 8,40 Z" />
          <rect className="pc" x={4} y={34} width={102} height={8} rx={4} />
          <rect className="pc" x={36} y={83} width={38} height={6} rx={2} />
          <path className="hair" d="M18,52 Q22,72 38,78" />
          <path className="ln" d="M96,48 L102,40" />
        </>
      );
    },
  },

  forceps: {
    w: 30,
    h: 120,
    anchors: {},
    Draw: () => (
      <>
        <path className="ln w3" d="M15,8 Q-2,62 13.5,117" />
        <path className="ln w3" d="M15,8 Q32,62 16.5,117" />
        <rect className="mt" x={11} y={2} width={8} height={9} rx={3} />
      </>
    ),
  },

  'test-tube-brush': {
    w: 26,
    h: 140,
    anchors: {},
    Draw: () => {
      const bristles: ReactNode[] = [];
      for (let i = 0; i < 12; i++) {
        const y = 92 + i * 3.6;
        bristles.push(<path key={i} className="th" d={`M13,${y} L${i % 2 ? 3 : 4},${y - 2} M13,${y} L${i % 2 ? 23 : 22},${y - 2}`} />);
      }
      return (
        <>
          <path className="ln" d="M13,16 C8,24 18,32 13,40 C8,48 18,56 13,64 C8,72 18,80 13,88 L13,96" />
          <ellipse className="ln w2" cx={13} cy={9} rx={5.5} ry={7} />
          <path className="pn" d="M5,96 Q5,90 13,90 Q21,90 21,96 L21,126 Q21,136 13,136 Q5,136 5,126 Z" />
          {bristles}
          <path className="th" d="M5,96 L1,95 M5,104 L0,104 M5,114 L1,114 M5,124 L1,126 M21,96 L25,95 M21,104 L26,104 M21,114 L25,114 M21,124 L25,126" />
          <path className="th" d="M8,134 L6,139 M13,136 L13,140 M18,134 L20,139" />
        </>
      );
    },
  },

  // ───────────────────────── Measurement ─────────────────────────

  balance: {
    w: 120,
    h: 70,
    anchors: { pan: { x: 60, y: 6, dir: -90 } },
    Draw: () => (
      <>
        <rect className="dk" x={14} y={66} width={16} height={4} rx={1} />
        <rect className="dk" x={90} y={66} width={16} height={4} rx={1} />
        <rect className="mt" x={57} y={10} width={6} height={22} />
        <path className="bd" d="M6,34 Q6,28 12,28 L108,28 Q114,28 114,34 L114,62 Q114,66 110,66 L10,66 Q6,66 6,62 Z" />
        <rect className="mt" x={34} y={6} width={52} height={5} rx={2.5} />
        <rect className="pn" x={14} y={38} width={44} height={20} rx={2.5} />
        <Txt x={36} y={48.5} size={11}>
          0.00
        </Txt>
        <circle className="pn" cx={78} cy={48} r={6} />
        <circle className="pn" cx={98} cy={48} r={6} />
        <path className="ln" d="M74,48 L82,48" />
        <circle className="ac" cx={98} cy={48} r={2.4} />
      </>
    ),
  },

  'ph-meter': {
    w: 124,
    h: 130,
    anchors: { electrode: { x: 104, y: 128, dir: 90 } },
    Draw: () => (
      <>
        <path className="ln w2" d="M104,16 L104,10 Q104,4 96,4 L48,4 Q40,4 40,12 L40,44" />
        <path className="bd" d="M4,50 Q4,44 10,44 L72,44 Q78,44 78,50 L78,122 Q78,126 74,126 L8,126 Q4,126 4,122 Z" />
        <rect className="pn" x={12} y={52} width={58} height={30} rx={3} />
        <Txt x={41} y={67.5} size={13}>
          7.00
        </Txt>
        <circle className="pn" cx={20} cy={102} r={5} />
        <circle className="pn" cx={41} cy={102} r={5} />
        <circle className="pn" cx={62} cy={102} r={5} />
        <circle className="ac" cx={62} cy={102} r={2} />
        <path className="hair" d="M12,116 L70,116" />
        <path className="gl" d="M99,24 L99,114 Q99,128 104,128 Q109,128 109,114 L109,24 Z" />
        <path className="th" d="M104,24 L104,118" />
        <rect className="dk" x={96} y={8} width={16} height={18} rx={3} />
        <rect className="mt" x={100} y={16} width={8} height={4} />
      </>
    ),
  },

  'indicator-paper': {
    w: 100,
    h: 62,
    anchors: {},
    Draw: () => (
      <>
        <rect className="pn" x={4} y={4} width={92} height={36} rx={3} />
        <rect className="lq t-pink" x={9} y={10} width={14} height={18} />
        <rect className="lq t-amber" x={25} y={10} width={14} height={18} />
        <rect className="lq t-green" x={41} y={10} width={14} height={18} />
        <rect className="lq t-water" x={57} y={10} width={14} height={18} />
        <rect className="lq t-violet" x={73} y={10} width={14} height={18} />
        <path className="hair" d="M16,32 L16,36 M32,32 L32,36 M48,32 L48,36 M64,32 L64,36 M80,32 L80,36" />
        <rect className="pn" x={22} y={44} width={56} height={11} rx={1.5} />
        <rect className="lq t-green" x={60} y={44.8} width={17.2} height={9.4} />
        <path className="th" d="M60,44 L60,55" />
      </>
    ),
  },

  stopwatch: {
    w: 70,
    h: 84,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={29} y={2} width={12} height={7} rx={2} />
        <rect className="mt" x={31.5} y={8} width={7} height={8} />
        <g transform="translate(35 50) rotate(-45)">
          <rect className="mt" x={-3.5} y={-38} width={7} height={8} rx={1.5} />
        </g>
        <circle className="bd" cx={35} cy={50} r={32} />
        <circle className="pn" cx={35} cy={50} r={26} />
        <Radial cx={35} cy={50} r0={22} r1={26} n={12} />
        <circle className="th" cx={35} cy={62} r={7} />
        <path className="ln w2" d="M35,50 L47,36" />
        <path className="ac" d="M34.4,50 L35,34 L35.6,50 Z" />
        <circle className="sd" cx={35} cy={50} r={2.6} />
      </>
    ),
  },

  ruler: {
    w: 220,
    h: 26,
    anchors: {},
    Draw: () => (
      <>
        <rect className="pn" x={2} y={2} width={216} height={22} rx={2} />
        <TicksH y={2} x0={8} x1={212} n={61} len={4} major={2} />
        <Txt x={8} y={17} size={7}>
          0
        </Txt>
        <Txt x={76} y={17} size={7}>
          10
        </Txt>
        <Txt x={144} y={17} size={7}>
          20
        </Txt>
        <Txt x={212} y={17} size={7}>
          30
        </Txt>
      </>
    ),
  },

  'vernier-caliper': {
    w: 222,
    h: 80,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={120} y={38} width={100} height={4} rx={1.5} />
        <path className="mt" d="M6,2 L16,2 L16,20 L214,20 L214,38 L16,38 L16,72 L14,78 L6,78 Z" />
        <TicksH y={20} x0={20} x1={210} n={39} len={4} major={5} />
        <path className="bd" d="M70,4 L76,4 L76,14 L132,14 L132,44 L80,44 L80,74 L78,76 L70,76 Z" />
        <rect className="pn" x={82} y={26} width={46} height={12} />
        <TicksH y={26} x0={84} x1={126} n={11} len={4} major={5} />
        <rect className="dk" x={98} y={6} width={14} height={8} rx={2} />
        <path className="hair" d="M82,17 L128,17" />
      </>
    ),
  },

  micrometer: {
    w: 170,
    h: 80,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={40} y={34} width={28} height={6} />
        <path
          className="mt"
          d="M6,22 L15,22 L15,52 Q15,63 26,63 L57,63 Q66,63 66,52 L66,22 L75,22 L75,62 Q75,74 62,74 L26,74 Q6,74 6,54 Z"
        />
        <rect className="mt" x={15} y={33.5} width={22} height={7} />
        <rect className="pn" x={75} y={30} width={48} height={14} />
        <path className="th" d="M75,37 L123,37" />
        <TicksH y={30} x0={80} x1={120} n={9} len={4} major={2} />
        <rect className="bd" x={110} y={26} width={42} height={22} rx={2} />
        <path className="hair" d="M116,26 L116,48 M122,26 L122,48 M128,26 L128,48 M134,26 L134,48 M140,26 L140,48 M146,26 L146,48" />
        <rect className="mt" x={152} y={30} width={16} height={14} rx={3} />
        <rect className="dk" x={36} y={16} width={14} height={6} rx={2} />
      </>
    ),
  },

  'spring-balance': {
    w: 30,
    h: 146,
    anchors: { ring: { x: 15, y: 2, dir: -90 }, hook: { x: 22, y: 143, dir: 90 } },
    Draw: () => (
      <>
        <path className="ln w2" d="M15,22 L15,16" />
        <circle className="ln w2" cx={15} cy={9} r={7} />
        <rect className="mt" x={4} y={20} width={22} height={100} rx={4} />
        <rect className="pn" x={9} y={32} width={12} height={66} />
        <Ticks x={9} y0={36} y1={94} n={11} len={4} major={5} />
        <path className="ln w2" d="M8,64 L22,64" />
        <rect className="dk" x={10} y={118} width={10} height={6} rx={1} />
        <path className="ln w2" d="M15,124 L15,136 A7,7 0 0 0 29,136 L29,130" />
      </>
    ),
  },

  manometer: {
    w: 80,
    h: 150,
    anchors: { inlet: { x: 2, y: 16, dir: 180 } },
    Draw: ({ tone = 'water' }) => (
      <>
        <rect className="wd" x={10} y={44} width={68} height={104} rx={3} />
        <rect className="pn" x={62} y={50} width={14} height={92} />
        <Ticks x={62} y0={54} y1={138} n={15} len={4} major={5} />
        <Clip d={MANO}>
          <rect className={`lq t-${tone}`} x={0} y={88} width={40} height={70} />
          <rect className={`lq t-${tone}`} x={40} y={74} width={40} height={84} />
          <path className="men" d="M20,88 L40,88 M40,74 L60,74" />
        </Clip>
        <path className="gl" d={MANO} />
      </>
    ),
  },

  hydrometer: {
    w: 16,
    h: 170,
    anchors: { body: { x: 8, y: 168, dir: 90 } },
    Draw: () => (
      <>
        <path className="gl" d={HYDRO} />
        <rect className="pn" x={6.2} y={8} width={3.6} height={84} />
        <Ticks x={6.2} y0={10} y1={90} n={9} len={2.2} major={4} />
        <path className="th" d="M3,112 L13,112" />
        <path className="dk" d="M4.4,160 Q4.4,152 8,152 Q11.6,152 11.6,160 Q11.6,166 8,166 Q4.4,166 4.4,160 Z" />
      </>
    ),
  },

  // ───────────────────────── Heat & sound ─────────────────────────

  calorimeter: {
    w: 100,
    h: 112,
    anchors: { mouth: { x: 40, y: 18, dir: -90 } },
    Draw: ({ level = 0.55, tone = 'water' }) => (
      <>
        <path className="bd" d="M6,28 L6,100 Q6,110 16,110 L84,110 Q94,110 94,100 L94,28 Z" />
        <path className="hair" d="M10,36 L10,100 M90,36 L90,100 M20,105 L80,105" />
        <path className="pn" d="M16,26 L16,92 Q16,100 24,100 L76,100 Q84,100 84,92 L84,26 Z" />
        <Liquid d={CALIN + ' Z'} y0={26} y1={100} level={level} tone={tone} />
        <path className="ln w2" d={CALIN} />
        <path className="ln" d="M72,86 L72,12" />
        <ellipse className="ln" cx={72} cy={88} rx={9} ry={3.2} />
        <circle className="ln w2" cx={72} cy={7} r={5} />
        <rect className="bd" x={8} y={18} width={27} height={8} rx={2} />
        <rect className="bd" x={45} y={18} width={47} height={8} rx={2} />
        <path className="ln" d="M35,18 L35,26 M45,18 L45,26" />
      </>
    ),
  },

  'tuning-fork': {
    w: 30,
    h: 148,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={12.5} y={96} width={5} height={42} />
        <rect className="mt" x={9.5} y={138} width={11} height={8} rx={2.5} />
        <path
          className="mt"
          d="M3,6 Q3,2 7,2 Q11,2 11,6 L11,78 A4,4 0 0 0 19,78 L19,6 Q19,2 23,2 Q27,2 27,6 L27,78 A12,12 0 0 1 3,78 Z"
        />
        <rect className="mt" x={10.5} y={88} width={9} height={12} rx={2} />
        <path className="hair" d="M7,10 L7,70 M23,10 L23,70" />
      </>
    ),
  },

  // ───────────────────────── Biology ─────────────────────────

  microscope: {
    w: 140,
    h: 200,
    anchors: { stage: { x: 58, y: 146, dir: -90 } },
    Draw: () => (
      <>
        <path
          className="bd"
          d="M70,26 L90,26 Q122,30 124,76 L124,126 Q124,160 116,182 L98,182 Q106,150 106,120 L106,80 Q104,54 84,50 L70,50 Z"
        />
        <rect className="bd" x={92} y={140} width={16} height={16} />
        <rect className="mt" x={52} y={156} width={12} height={12} />
        <path className="pn" d="M44,182 L50,168 L66,168 L72,182 Z" />
        <rect className="mt" x={22} y={146} width={78} height={8} rx={2} />
        <rect className="dk" x={32} y={142} width={6} height={4} />
        <rect className="dk" x={78} y={142} width={6} height={4} />
        <rect className="mt" x={42} y={110} width={8} height={20} rx={1.5} />
        <rect className="mt" x={66} y={110} width={8} height={20} rx={1.5} />
        <rect className="mt" x={54} y={110} width={8} height={32} rx={1.5} />
        <path className="dk" d="M42,100 L74,100 L70,112 L46,112 Z" />
        <rect className="bd" x={46} y={30} width={24} height={70} rx={2} />
        <rect className="mt" x={52} y={10} width={12} height={22} />
        <rect className="dk" x={50} y={4} width={16} height={7} rx={2} />
        <path className="hair" d="M52,40 L70,40 M52,86 L70,86" />
        <path className="bd" d="M12,198 L12,190 Q12,180 24,180 L120,180 Q132,180 132,190 L132,198 Z" />
        <circle className="mt" cx={115} cy={128} r={9} />
        <circle className="dk" cx={115} cy={128} r={3.2} />
        <circle className="mt" cx={115} cy={150} r={6} />
        <circle className="dk" cx={115} cy={150} r={2.2} />
      </>
    ),
  },

  'microscope-slide': {
    w: 120,
    h: 40,
    anchors: { slide: { x: 60, y: 36, dir: 90 } },
    Draw: ({ variant }) =>
      variant === 'edge' ? (
        // Side view: a thin slide with the cover slip and the specimen in the middle (used when it lies on the stage).
        <>
          <rect className="gl" x={30} y={32.5} width={60} height={3.5} rx={0.8} />
          <rect className="ac" x={54} y={31} width={12} height={1.6} />
          <rect className="gl" x={50} y={29.6} width={20} height={1.6} />
        </>
      ) : (
      <>
        <rect className="gl" x={4} y={4} width={112} height={32} rx={2} />
        <rect className="fr" x={4} y={4} width={26} height={32} rx={2} />
        <rect className="gl" x={49} y={9} width={22} height={22} />
        <path
          className="ac"
          d="M54,21 Q55,14 61,15 Q66,13 67,19 Q69,25 63,26 Q57,28 54,21 Z"
        />
        <path className="hair" d="M8,12 L24,12 M8,16 L20,16" />
      </>
      ),
  },

  magnifier: {
    w: 70,
    h: 110,
    anchors: {},
    Draw: () => (
      <>
        <rect className="wd" x={29} y={66} width={12} height={42} rx={5} />
        <rect className="mt" x={30} y={60} width={10} height={9} rx={2} />
        <circle className="mt" cx={35} cy={33} r={31} />
        <circle className="gl" cx={35} cy={33} r={25} />
        <path className="th" d="M18,26 Q22,16 32,13" />
      </>
    ),
  },

  'inoculating-loop': {
    w: 20,
    h: 132,
    anchors: {},
    Draw: () => (
      <>
        <rect className="wd" x={5} y={3} width={10} height={58} rx={4} />
        <path className="hair" d="M5,14 L15,14 M5,18 L15,18 M5,22 L15,22" />
        <rect className="mt" x={7.5} y={60} width={5} height={12} rx={1.5} />
        <path className="ln" d="M10,72 L10,113" />
        <ellipse className="ln" cx={10} cy={121} rx={6.5} ry={8} />
      </>
    ),
  },

  'dissecting-kit': {
    w: 150,
    h: 130,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={14} y={62} width={14} height={64} rx={3} />
        <path className="mt" d="M17,62 L17,36 Q18,20 26,8 Q27,28 25,36 L25,62 Z" />
        <path className="hair" d="M21,70 L21,118" />
        <ScissorHalf tip={[65, 6]} p={[77, 56]} />
        <ScissorHalf tip={[89, 6]} p={[77, 56]} />
        <circle className="dk" cx={77} cy={56} r={2.6} />
        <rect className="wd" x={120} y={50} width={10} height={72} rx={5} />
        <rect className="mt" x={122} y={42} width={6} height={10} rx={1.5} />
        <path className="ln" d="M125,42 L125,6" />
      </>
    ),
  },

  // ───────────────────────── Equipment ─────────────────────────

  'rotary-evaporator': {
    w: 220,
    h: 212,
    anchors: {},
    Draw: () => {
      const FL = roundFlask(0, 0, 28, 6, -76);
      const tf = 'translate(58 146) rotate(50)';
      const RF = roundFlask(166, 168, 24, 6, 146);
      return (
        <>
          <rect className="bd" x={4} y={198} width={208} height={12} rx={4} />
          <rect className="mt" x={196} y={20} width={10} height={178} />
          <rect className="bd" x={136} y={64} width={64} height={16} rx={3} />
          <rect className="bd" x={12} y={160} width={96} height={38} rx={4} />
          <rect className="dk" x={20} y={184} width={14} height={4} rx={1} />
          <circle className="pn" cx={92} cy={181} r={6} />
          <path className="ln" d="M92,181 L96,178" />
          <circle className="ac" cx={78} cy={181} r={2} />
          <g transform={tf}>
            <path className="gl" d={FL} />
          </g>
          <Clip d={FL} tf={tf}>
            <rect className="lq t-amber" x={0} y={150} width={220} height={40} />
            <path className="men" d="M0,150 L220,150" />
          </Clip>
          <rect className="lq t-water" x={15} y={166} width={90} height={28} />
          <path className="men" d="M15,166 L105,166" />
          <rect className="mt" x={10} y={157} width={100} height={4} rx={2} />
          <g transform={tf}>
            <path className="ln" d={FL} />
            <rect className="mt" x={-8} y={-84} width={16} height={8} rx={2} />
            <rect className="bd" x={-10} y={-114} width={20} height={32} rx={3} />
            <rect className="dk" x={-7} y={-120} width={14} height={6} rx={2} />
          </g>
          <rect className="gl" x={138} y={71} width={14} height={9} />
          <rect className="gl" x={160} y={26} width={12} height={16} />
          <rect className="dk" x={158} y={22} width={16} height={5} rx={1.5} />
          <rect className="gl" x={150} y={40} width={32} height={92} rx={5} />
          <path
            className="ln"
            d="M156,50 L176,57 L156,64 L176,71 L156,78 L176,85 L156,92 L176,99 L156,106 L176,113 L156,120"
          />
          <Barb x={182} y={54} deg={0} len={10} />
          <Barb x={182} y={118} deg={0} len={10} />
          <rect className="gl" x={162} y={132} width={8} height={16} />
          <Liquid d={RF + ' Z'} y0={146} y1={192} level={0.22} tone="water" />
          <path className="gl" d={RF} />
          <rect className="mt" x={161} y={141} width={10} height={4} rx={1} />
        </>
      );
    },
  },

  centrifuge: {
    w: 150,
    h: 120,
    anchors: {},
    Draw: () => {
      const holes: ReactNode[] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + 0.3;
        holes.push(
          <ellipse key={i} className="dk" cx={f(75 + 33 * Math.cos(a))} cy={f(54 + 7.4 * Math.sin(a))} rx={5.2} ry={2} />,
        );
      }
      return (
        <>
          <path className="gl" d="M24,48 L32,6 Q34,3 38,3 L112,3 Q116,3 118,6 L126,48 Z" />
          <path className="th" d="M36,14 L40,34" />
          <rect className="dk" x={62} y={0} width={26} height={4} rx={2} />
          <rect className="dk" x={12} y={114} width={18} height={5} rx={1.5} />
          <rect className="dk" x={120} y={114} width={18} height={5} rx={1.5} />
          <path className="bd" d="M6,58 Q6,46 18,46 L132,46 Q144,46 144,58 L144,108 Q144,114 138,114 L12,114 Q6,114 6,108 Z" />
          <ellipse className="dk" cx={75} cy={54} rx={60} ry={13} />
          <ellipse className="pn" cx={75} cy={54} rx={46} ry={10} />
          {holes}
          <ellipse className="mt" cx={75} cy={53} rx={7} ry={3} />
          <rect className="dk" x={16} y={76} width={44} height={22} rx={2.5} />
          <path className="acl" d="M22,87 L30,87 L34,81 L40,93 L44,87 L54,87" />
          <circle className="pn" cx={96} cy={87} r={10} />
          <path className="ln" d="M96,87 L101,81" />
          <circle className="ac" cx={125} cy={80} r={3.6} />
          <circle className="pn" cx={125} cy={94} r={3.6} />
        </>
      );
    },
  },

  // ───────────────────────── Safety ─────────────────────────

  'safety-goggles': {
    w: 130,
    h: 56,
    anchors: {},
    Draw: () => (
      <>
        <rect className="rb" x={0} y={20} width={12} height={10} rx={3} />
        <rect className="rb" x={118} y={20} width={12} height={10} rx={3} />
        <path
          className="bd"
          d="M7,14 Q7,6 17,6 L113,6 Q123,6 123,14 L123,34 Q123,48 109,48 L84,48 Q70,48 65,38 Q60,48 46,48 L21,48 Q7,48 7,34 Z"
        />
        {/* Clear lenses: a light backing first, then the glass layer on top. */}
        <path className="pn" d="M14,13 L58,13 L58,32 Q58,41 46,41 L24,41 Q14,41 14,32 Z" />
        <path className="pn" d="M72,13 L116,13 L116,32 Q116,41 106,41 L84,41 Q72,41 72,32 Z" />
        <path className="gl" d="M14,13 L58,13 L58,32 Q58,41 46,41 L24,41 Q14,41 14,32 Z" />
        <path className="gl" d="M72,13 L116,13 L116,32 Q116,41 106,41 L84,41 Q72,41 72,32 Z" />
        <path className="th" d="M20,20 Q22,17 28,16 M78,20 Q80,17 86,16" />
        <circle className="dk" cx={26} cy={9.5} r={1.4} />
        <circle className="dk" cx={104} cy={9.5} r={1.4} />
        <circle className="dk" cx={46} cy={9.5} r={1.4} />
        <circle className="dk" cx={84} cy={9.5} r={1.4} />
      </>
    ),
  },

  'lab-coat': {
    w: 120,
    h: 144,
    anchors: {},
    Draw: () => (
      <>
        <path
          className="pn"
          d="M44,6 L18,16 Q10,18 8,28 L2,98 L22,102 L26,52 L26,140 L94,140 L94,52 L98,102 L118,98 L112,28 Q110,18 102,16 L76,6 Z"
        />
        <path className="th" d="M20,20 Q28,36 26,52 M100,20 Q92,36 94,52" />
        <path className="th" d="M3,90 L23,94 M117,90 L97,94" />
        <path className="pn" d="M44,6 L32,14 L52,46 L60,36 Z" />
        <path className="pn" d="M76,6 L88,14 L68,46 L60,36 Z" />
        <path className="th" d="M60,46 L60,140" />
        <circle className="dk" cx={56} cy={62} r={2.2} />
        <circle className="dk" cx={56} cy={86} r={2.2} />
        <circle className="dk" cx={56} cy={110} r={2.2} />
        <circle className="dk" cx={56} cy={130} r={2.2} />
        <path className="pn" d="M70,56 L90,56 L90,78 L70,78 Z" />
        <path className="th" d="M70,60 L90,60" />
        <path className="acl" d="M82,52 L82,60" />
        <path className="pn" d="M30,98 L48,98 L48,122 L30,122 Z" />
        <path className="pn" d="M72,98 L90,98 L90,122 L72,122 Z" />
        <path className="th" d="M30,102 L48,102 M72,102 L90,102" />
      </>
    ),
  },

  'lab-gloves': {
    w: 138,
    h: 108,
    anchors: {},
    Draw: () => (
      <>
        <g transform="translate(2 1)">
          <Glove />
        </g>
        <g transform="translate(136 1) scale(-1 1)">
          <Glove />
        </g>
      </>
    ),
  },

  'fume-hood': {
    w: 170,
    h: 204,
    anchors: {},
    Draw: () => (
      <>
        <rect className="mt" x={70} y={0} width={30} height={12} />
        <rect className="bd" x={8} y={10} width={154} height={26} rx={3} />
        <rect className="pn" x={16} y={36} width={138} height={92} />
        <path className="th" d="M16,56 L154,56 M16,112 L154,112" />
        <rect className="bd" x={8} y={36} width={10} height={94} />
        <rect className="bd" x={152} y={36} width={10} height={94} />
        <rect className="gl" x={18} y={68} width={134} height={58} />
        <path className="th" d="M30,76 L52,100 M40,74 L62,98" />
        <rect className="dk" x={70} y={118} width={30} height={7} rx={2} />
        <path className="acl w2" d="M42,66 L42,48 M36,54 L42,48 L48,54" />
        <path className="acl w2" d="M85,66 L85,48 M79,54 L85,48 L91,54" />
        <path className="acl w2" d="M128,66 L128,48 M122,54 L128,48 L134,54" />
        <path className="acl w2" d="M85,24 L85,14 M80,19 L85,14 L90,19" />
        <rect className="pc" x={4} y={128} width={162} height={8} rx={2} />
        <rect className="bd" x={10} y={136} width={150} height={62} />
        <path className="ln" d="M85,138 L85,198" />
        <rect className="dk" x={76} y={156} width={4} height={16} rx={1.5} />
        <rect className="dk" x={90} y={156} width={4} height={16} rx={1.5} />
        <rect className="dk" x={10} y={198} width={150} height={5} />
      </>
    ),
  },

  'fire-extinguisher': {
    w: 64,
    h: 140,
    anchors: {},
    Draw: () => (
      <>
        <path className="ln w2" d="M40,27 Q54,28 56,46 L56,106" />
        <rect className="dk" x={51} y={104} width={10} height={20} rx={3} />
        <path
          className="red"
          d="M10,52 Q10,40 20,38 L20,30 L32,30 L32,38 Q42,40 42,52 L42,128 Q42,136 34,136 L18,136 Q10,136 10,128 Z"
        />
        <path
          className="ln"
          d="M10,52 Q10,40 20,38 L20,30 L32,30 L32,38 Q42,40 42,52 L42,128 Q42,136 34,136 L18,136 Q10,136 10,128 Z"
        />
        <rect className="pn" x={10} y={66} width={32} height={34} />
        <path className="ac" d="M26,72 Q31,79 28,85 Q30,87 27,92 Q22,92 22,86 Q22,81 26,72 Z" />
        <path className="hair" d="M14,94 L38,94" />
        <rect className="mt" x={16} y={18} width={24} height={12} rx={2} />
        <polygon className="mt" points="16,21 4,25 4,32 16,29" />
        <polygon className="mt" points="40,19 56,12 56,17 40,25" />
        <circle className="ln" cx={47} cy={24} r={2.4} />
        <circle className="pn" cx={28} cy={25} r={3} />
      </>
    ),
  },

  'eyewash-station': {
    w: 100,
    h: 162,
    anchors: {},
    Draw: () => (
      <>
        <path className="acl w2" d="M26,46 Q34,14 48,26" />
        <path className="acl w2" d="M74,46 Q66,14 52,26" />
        <circle className="ac" cx={21} cy={36} r={1.8} />
        <circle className="ac" cx={79} cy={36} r={1.8} />
        <circle className="ac" cx={46} cy={16} r={1.8} />
        <circle className="ac" cx={54} cy={16} r={1.8} />
        <rect className="mt" x={43} y={86} width={14} height={66} />
        <rect className="bd" x={22} y={150} width={56} height={10} rx={3} />
        <rect className="mt" x={24.5} y={52} width={5} height={12} />
        <rect className="mt" x={70.5} y={52} width={5} height={12} />
        <path className="dk" d="M19,52 Q19,44 27,44 Q35,44 35,52 Z" />
        <path className="dk" d="M65,52 Q65,44 73,44 Q81,44 81,52 Z" />
        <path className="mt" d="M8,62 L92,62 Q88,90 50,90 Q12,90 8,62 Z" />
        <path className="hair" d="M18,68 Q30,80 50,82" />
        <path className="ln w2" d="M57,104 L76,108" />
        <rect className="red" x={66} y={106} width={26} height={18} rx={4} />
        <rect className="ln" x={66} y={106} width={26} height={18} rx={4} />
      </>
    ),
  },
};
