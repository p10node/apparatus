/** Filtration, extraction, distillation; joints & adapters; gas preparation and handling. */
import type { ReactNode } from 'react';
import type { Glyph, GlyphSet } from './types.ts';
import type { P } from './kit.tsx';
import { Barb, Cone, Liquid, Rim, Socket, Stopcock, Term, Ticks, along, f, line, poly } from './kit.tsx';

// ───────────────────────── Condensers (sharing one water jacket) ─────────────────────────

const JACKET = 'M21,30 Q12,32 12,42 L12,158 Q12,168 21,170 L31,170 Q40,168 40,158 L40,42 Q40,32 31,30 Z';

function condenser(inner: ReactNode): Glyph {
  return {
    w: 52,
    h: 206,
    anchors: {
      top: { x: 26, y: 0, dir: -90 },
      bottom: { x: 26, y: 190, dir: 90 },
      'water-in': { x: 0, y: 150, dir: 180 },
      'water-out': { x: 52, y: 50, dir: 0 },
      grip: { x: 26, y: 100, dir: 0, r: 14 },
    },
    tag: [50, 112],
    Draw: () => (
      <>
        <Barb x={40} y={50} deg={0} />
        <Barb x={12} y={150} deg={180} />
        <path className="lq t-clear" d={JACKET} />
        <path
          className="ln"
          d="M21,30 Q12,32 12,42 L12,158 Q12,168 21,170 M31,30 Q40,32 40,42 L40,158 Q40,168 31,170"
        />
        {inner}
        <Socket x={26} y={0} />
        <Cone x={26} y={190} />
      </>
    ),
  };
}

const allihnSide = (x: number, out: number) => {
  let d = `M${x},14 L${x},40`;
  for (let y = 40; y < 160; y += 24) d += ` Q${x + out},${y + 12} ${x},${y + 24}`;
  return `${d} L${x},186 L${x + (out > 0 ? 2.5 : -2.5)},190`;
};

const grahamCoil = () => {
  let d = 'M26,40';
  for (let y = 40; y < 160; y += 15) d += ` Q37,${y + 3.75} 26,${y + 7.5} Q15,${y + 11.25} 26,${y + 15}`;
  return d;
};

const vigreuxSide = (x: number, inward: number, offset: number) => {
  let d = `M${x},14`;
  for (let y = 36 + offset; y < 160; y += 26) d += ` L${x},${y - 5} L${x + inward},${y} L${x},${y + 5}`;
  return `${d} L${x},170 L${x + (inward > 0 ? 0.5 : -0.5)},174`;
};

// ───────────────────────── Still heads & bends: geometry computed in code ─────────────────────────

const SH_O: P = [26, 30];
const SH_DEG = 15;
const shSide = along(SH_O, SH_DEG, 62);

const RA_B: P = [50, 26];
const raMouth = along(RA_B, 195, 36);

const SEP =
  'M22,10 L22,24 Q4,34 4,62 Q4,92 26,140 L26,142 L34,142 L34,140 Q56,92 56,62 Q56,34 38,24 L38,10';
const DROP = 'M15,11 L15,18 Q6,22 6,32 L6,96 Q6,108 16,112 L16,118 L24,118 L24,112 Q34,108 34,96 L34,32 Q34,22 25,18 L25,11';
const DRECHSEL =
  'M22,26 L22,32 Q12,36 12,46 L12,116 Q12,122 18,122 L46,122 Q52,122 52,116 L52,46 Q52,36 42,32 L42,26';
const KIPP_BOTTOM = 'M43,134 Q20,140 20,162 Q20,186 34,188 L66,188 Q80,186 80,162 Q80,140 57,134';

export const train: GlyphSet = {
  funnel: {
    w: 80,
    h: 98,
    anchors: {
      mouth: { x: 40, y: 4, dir: -90 },
      stem: { x: 40, y: 96, dir: 90 },
      seat: { x: 40, y: 30, dir: 90, r: 19 },
    },
    tag: [70, 44],
    Draw: ({ variant, level, tone }) => (
      <>
        {variant === 'paper' && (
          <>
            <polygon className="pn" points="9,7 40,50 71,7" />
            <Liquid d="M9,7 L40,50 L71,7 Z" y0={7} y1={50} level={level} tone={tone} />
          </>
        )}
        <path className="gl" d="M4,4 L36,52 L36,90 L44,96 L44,52 L76,4" />
        <path className="ln w2" d="M1,4 L7,4 M73,4 L79,4" />
      </>
    ),
  },

  'filter-paper': {
    w: 70,
    h: 70,
    anchors: {},
    Draw: () => (
      <>
        <circle className="pn" cx={35} cy={35} r={30} />
        <path className="fr" d="M35,35 L35,5 A30,30 0 0 1 65,35 Z" />
        <path className="th dash" d="M5,35 L65,35 M35,5 L35,65" />
      </>
    ),
  },

  'buchner-funnel': {
    w: 96,
    h: 98,
    anchors: { mouth: { x: 48, y: 4, dir: -90 }, stem: { x: 48, y: 68, dir: 90 } },
    tag: [94, 30],
    Draw: ({ level, tone }) => (
      <>
        <path className="pc" d="M8,4 L8,38 L42,64 L42,90 L54,96 L54,64 L88,38 L88,4" />
        <Liquid d="M8,4 L8,38 L88,38 L88,4 Z" y0={10} y1={37} level={level} tone={tone} />
        <path className="ln" d="M8,4 L8,38 L42,64 L42,90 L54,96 L54,64 L88,38 L88,4" />
        <path className="ln w2" d="M5,4 L11,4 M85,4 L91,4" />
        <path className="th dash" d="M8,38 L88,38" />
        <path className="acl" d="M10,35.5 L86,35.5" />
      </>
    ),
  },

  'separatory-funnel': {
    w: 60,
    h: 188,
    anchors: {
      top: { x: 30, y: 1, dir: -90 },
      tip: { x: 30, y: 186, dir: 90 },
      seat: { x: 30, y: 104, dir: 90, r: 17 },
    },
    tag: [60, 50],
    Draw: ({ level, tone, variant }) => (
      <>
        {variant === 'layers' ? (
          <>
            <Liquid d={SEP} y0={30} y1={142} level={0.74} base={0.4} tone="amber" />
            <Liquid d={SEP} y0={30} y1={142} level={0.4} tone="water" />
          </>
        ) : (
          <Liquid d={SEP} y0={30} y1={142} level={level} tone={tone} />
        )}
        <path className="gl" d={SEP} />
        <path className="gl" d="M27,150 L27,180 L33,186 L33,150" />
        <Stopcock x={30} y={146} w={8} />
        <path className="fr" d="M23,10 L22,4 Q22,1 26,1 L34,1 Q38,1 38,4 L37,10 Z" />
      </>
    ),
  },

  'dropping-funnel': {
    w: 52,
    h: 162,
    anchors: { top: { x: 20, y: 0, dir: -90 }, bottom: { x: 20, y: 150, dir: 90 } },
    tag: [-6, 60],
    Draw: ({ level, tone }) => (
      <>
        <path className="ln" d="M34,38 L42,38 Q46,38 46,42 L46,136 Q46,140 42,140 L24,140" />
        <Liquid d={DROP} y0={30} y1={118} level={level} tone={tone} />
        <path className="gl" d={DROP} />
        <path className="gl" d="M16,130 L16,146 L15.25,150 L24.75,150 L24,146 L24,130" />
        <Stopcock x={20} y={124} w={8} side={-1} />
        <Ticks x={6} y0={96} y1={40} n={8} len={4} major={7} />
        <Socket x={20} y={0} size={14} />
        <Cone x={20} y={150} size={14} />
      </>
    ),
  },

  'thistle-funnel': {
    w: 36,
    h: 208,
    anchors: { mouth: { x: 18, y: 2, dir: -90 }, stem: { x: 18, y: 70, dir: 90 } },
    tag: [36, 30],
    Draw: () => (
      <path className="gl" d="M4,2 Q2,16 13,24 Q15,26 15,32 L15,206 L21,206 L21,32 Q21,26 23,24 Q34,16 32,2" />
    ),
  },

  'liebig-condenser': condenser(
    <path className="ln" d="M21,14 L21,186 L18.5,190 M31,14 L31,186 L33.5,190" />,
  ),

  'allihn-condenser': condenser(<path className="ln" d={`${allihnSide(21, -7)} ${allihnSide(31, 7)}`} />),

  'graham-condenser': condenser(
    <>
      <path className="ln" d="M21,14 L21,36 Q21,40 26,40 M31,14 L31,36 Q31,40 26,40" />
      <path className="ln w2" d={grahamCoil()} />
      <path className="ln" d="M26,160 Q21,160 21,164 L21,186 L18.5,190 M26,160 Q31,160 31,164 L31,186 L33.5,190" />
    </>,
  ),

  'vigreux-column': {
    w: 30,
    h: 190,
    anchors: {
      top: { x: 15, y: 0, dir: -90 },
      bottom: { x: 15, y: 174, dir: 90 },
      grip: { x: 15, y: 24, dir: 0, r: 8 },
    },
    tag: [32, 100],
    Draw: () => (
      <>
        <rect className="gf" x={7} y={14} width={16} height={160} />
        <path className="ln" d={`${vigreuxSide(7, 5, 0)} ${vigreuxSide(23, -5, 13)}`} />
        <Socket x={15} y={0} />
        <Cone x={15} y={174} />
      </>
    ),
  },

  'soxhlet-extractor': {
    w: 70,
    h: 186,
    anchors: {
      top: { x: 30, y: 0, dir: -90 },
      bottom: { x: 30, y: 170, dir: 90 },
      grip: { x: 30, y: 26, dir: 0, r: 9 },
    },
    tag: [74, 90],
    Draw: ({ level, tone = 'amber' }) => {
      const chamber = 'M22,14 L22,20 Q12,22 12,30 L12,112 Q12,122 25,128 L25,166 L22.5,170 L37.5,170 L35,166 L35,128 Q48,122 48,112 L48,30 Q48,22 38,20 L38,14';
      return (
        <>
          <path className="ln" d="M25,154 L7,154 Q2,154 2,149 L2,33 Q2,28 7,28 L12,28" />
          <path className="ln" d="M25,149 L9,149 Q7,149 7,147 L7,35 Q7,33 9,33 L12,33" />
          <path className="ln" d="M48,110 L54,110 Q58,110 58,106 L58,64 Q58,58 62,58 Q66,58 66,64 L66,138 Q66,144 60,144 L35,144" />
          <Liquid d="M12,30 L12,112 Q12,122 25,128 L35,128 Q48,122 48,112 L48,30 Z" y0={40} y1={126} level={level} tone={tone} />
          <path className="gl" d={chamber} />
          <rect className="pn dash" x={18} y={46} width={24} height={64} rx={4} />
          <path className="hair" d="M22,60 L38,60 M22,70 L38,70 M22,80 L38,80 M22,90 L38,90 M22,100 L38,100" />
          <Socket x={30} y={0} />
          <Cone x={30} y={170} />
        </>
      );
    },
  },

  'chromatography-column': {
    w: 40,
    h: 218,
    anchors: {
      top: { x: 18, y: 2, dir: -90 },
      tip: { x: 18, y: 216, dir: 90 },
      grip: { x: 18, y: 28, dir: 0, r: 8 },
    },
    tag: [36, 100],
    Draw: () => (
      <>
        <rect className="lq t-clear" x={10.8} y={30} width={14.4} height={28} />
        <rect className="fr" x={10} y={60} width={16} height={108} />
        <rect className="lq t-pink" x={10.8} y={84} width={14.4} height={9} />
        <rect className="lq t-violet" x={10.8} y={116} width={14.4} height={7} />
        <rect className="lq t-amber" x={10.8} y={140} width={14.4} height={6} />
        <rect className="pn" x={10} y={56} width={16} height={4} />
        <rect className="pn" x={10} y={168} width={16} height={4} />
        <path className="gl" d="M10,2 L10,172 Q10,178 15,180 L15,182 L21,182 L21,180 Q26,178 26,172 L26,2" />
        <Rim x={18} y={2} half={8} />
        <path className="gl" d="M15.5,192 L15.5,200 L17,216 L19,216 L20.5,200 L20.5,192" />
        <Stopcock x={18} y={187} w={6} />
      </>
    ),
  },

  // ───────────────────────── Joints & adapters ─────────────────────────

  'still-head': {
    w: 104,
    h: 86,
    anchors: {
      bottom: { x: 20, y: 70, dir: 90 },
      top: { x: 20, y: 0, dir: -90 },
      side: { x: f(shSide[0]), y: f(shSide[1]), dir: SH_DEG },
    },
    tag: [58, 12],
    Draw: () => (
      <>
        <polygon
          className="gf"
          points={poly([26, 24.82], along(SH_O, SH_DEG, 62, -5), along(SH_O, SH_DEG, 62, 5), [26, 35.18])}
        />
        <rect className="gf" x={14} y={11} width={12} height={59} />
        <path
          className="ln"
          d={[
            'M14,11 L14,66 L12.5,70',
            'M26,11 L26,24.82',
            'M26,35.18 L26,66 L27.5,70',
            line([26, 24.82], along(SH_O, SH_DEG, 58, -5), along(SH_O, SH_DEG, 62, -7.5)),
            line([26, 35.18], along(SH_O, SH_DEG, 58, 5), along(SH_O, SH_DEG, 62, 7.5)),
          ].join(' ')}
        />
        <Socket x={20} y={0} size={14} />
        <Cone x={20} y={70} />
        <Cone x={shSide[0]} y={shSide[1]} deg={SH_DEG} />
      </>
    ),
  },

  'claisen-adapter': {
    w: 64,
    h: 110,
    anchors: {
      bottom: { x: 18, y: 96, dir: 90 },
      top: { x: 18, y: 0, dir: -90 },
      side: { x: 52, y: 0, dir: -90 },
    },
    tag: [62, 70],
    Draw: () => (
      <>
        <rect className="gf" x={10} y={14} width={16} height={82} />
        <path className="gf" d="M26,74 Q60,72 60,44 L60,14 L44,14 L44,40 Q44,56 26,56 Z" />
        <path
          className="ln"
          d="M10,14 L10,92 L10.5,96 M26,14 L26,56 M26,74 L26,92 L25.5,96 M26,74 Q60,72 60,44 L60,14 M26,56 Q44,56 44,40 L44,14"
        />
        <Socket x={18} y={0} />
        <Socket x={52} y={0} />
        <Cone x={18} y={96} />
      </>
    ),
  },

  'receiver-adapter': {
    w: 72,
    h: 78,
    anchors: {
      top: { x: f(raMouth[0]), y: f(raMouth[1]), dir: 195 },
      bottom: { x: 50, y: 62, dir: 90 },
      vent: { x: 70, y: 44, dir: 0 },
    },
    tag: [66, 14],
    Draw: () => {
      const u1 = along(RA_B, 195, 22, 8);
      const l1 = along(RA_B, 195, 22, -8);
      return (
        <>
          <Barb x={58} y={44} deg={0} />
          <polygon className="gf" points={poly(u1, [46, 16.64], [58, 22], [58, 62], [42, 62], [42, 32.14], l1)} />
          <path
            className="ln"
            d={`M${f(u1[0])},${f(u1[1])} L46,16.64 Q58,19.86 58,31 L58,41.5 M58,46.5 L58,58 L57.5,62 M${f(l1[0])},${f(l1[1])} L42,32.14 L42,58 L42.5,62`}
          />
          <Socket x={raMouth[0]} y={raMouth[1]} deg={15} />
          <Cone x={50} y={62} />
        </>
      );
    },
  },

  'thermometer-adapter': {
    w: 20,
    h: 34,
    anchors: { bottom: { x: 10, y: 22, dir: 90 }, bore: { x: 10, y: 0, dir: -90 } },
    tag: [24, 8],
    Draw: () => (
      <>
        <rect className="gl" x={4} y={9} width={12} height={13} />
        <rect className="rb" x={2} y={0} width={16} height={10} rx={2} />
        <Cone x={10} y={22} size={14} />
      </>
    ),
  },

  'reducing-adapter': {
    w: 24,
    h: 44,
    anchors: { bottom: { x: 12, y: 28, dir: 90 }, top: { x: 12, y: 0, dir: -90 } },
    Draw: () => (
      <>
        <path className="gl" d="M7,11 Q4,14 4,20 L4,25 L4.5,28 L19.5,28 L20,25 L20,20 Q20,14 17,11" />
        <Socket x={12} y={0} size={14} />
        <Cone x={12} y={28} />
      </>
    ),
  },

  'drying-tube': {
    w: 60,
    h: 68,
    anchors: { bottom: { x: 12, y: 52, dir: 90 }, vent: { x: 58, y: 18, dir: 0 } },
    tag: [40, 40],
    Draw: () => (
      <>
        <path
          className="gl"
          d="M4.5,52 L7,48 L7,22 Q7,13 16,13 L24,13 Q24,8 30,8 L46,8 Q52,8 52,14 L52,15.5 L58,15.5 L58,20.5 L52,20.5 L52,22 Q52,28 46,28 L30,28 Q24,28 24,23 L20,23 Q17,23 17,26 L17,48 L19.5,52"
        />
        {(
          [
            [30, 18],
            [35, 14],
            [36, 22],
            [41, 18],
            [46, 14],
            [46, 22],
          ] as P[]
        ).map(([x, y]) => (
          <circle key={`${x}-${y}`} className="pc" cx={x} cy={y} r={2.3} />
        ))}
        <path className="hair" d="M26.5,10 L26.5,26 M49.5,10 L49.5,26" />
        <Cone x={12} y={52} />
      </>
    ),
  },

  'glass-stopper': {
    w: 30,
    h: 32,
    anchors: { cone: { x: 15, y: 16, dir: 90 } },
    Draw: () => (
      <>
        <path
          className="gl"
          d="M7.5,16 L7.5,13 Q5,13 5,9 L5,5 Q5,2 9,2 L21,2 Q25,2 25,5 L25,9 Q25,13 22.5,13 L22.5,16 Z"
        />
        <Cone x={15} y={16} />
      </>
    ),
  },

  'keck-clip': {
    w: 44,
    h: 40,
    anchors: {},
    Draw: () => (
      <>
        <polygon className="ac" points="6,8 38,8 34,32 10,32" opacity={0.85} />
        <polygon className="ln" points="6,8 38,8 34,32 10,32" />
        <ellipse className="pn" cx={22} cy={20} rx={8} ry={7} />
        <path className="ln w2" d="M3,8 L41,8 M7,32 L37,32" />
      </>
    ),
  },

  'rubber-stopper': {
    w: 30,
    h: 22,
    anchors: { plug: { x: 15, y: 12, dir: 90 }, bore: { x: 15, y: 1, dir: -90 } },
    tag: [34, 6],
    Draw: () => (
      <>
        <polygon className="rb" points="5,1 25,1 21.5,21 8.5,21" />
        <path className="hair dash" d="M12,1 L12,21 M18,1 L18,21" />
      </>
    ),
  },

  'rubber-tubing': {
    w: 110,
    h: 50,
    anchors: { a: { x: 6, y: 38, dir: 117 }, b: { x: 104, y: 14, dir: -52 } },
    Draw: () => (
      <>
        <path className="hose-o" d="M6,38 C30,-10 60,70 104,14" />
        <path className="hose" d="M6,38 C30,-10 60,70 104,14" />
      </>
    ),
  },

  // ───────────────────────── Gas preparation & handling ─────────────────────────

  'gas-washing-bottle': {
    w: 70,
    h: 124,
    anchors: {
      inlet: { x: 0, y: 6.5, dir: 180 },
      outlet: { x: 70, y: 6.5, dir: 0 },
      base: { x: 32, y: 122, dir: 90 },
    },
    tag: [62, 80],
    Draw: ({ level = 0.45, tone = 'water' }) => (
      <>
        <Liquid d={DRECHSEL} y0={40} y1={122} level={level} tone={tone} />
        <path className="gl" d={DRECHSEL} />
        <path className="ln" d="M26,110 L26,13 Q26,9 22,9 L0,9 M31,110 L31,9 Q31,4 26,4 L0,4" />
        <path className="ln" d="M40,36 L40,13 Q40,9 44,9 L70,9 M35,36 L35,9 Q35,4 40,4 L70,4" />
        <rect className="fr" x={21} y={15} width={22} height={12} rx={1.5} />
        <circle className="th" cx={22} cy={104} r={2} />
        <circle className="th" cx={36} cy={98} r={1.6} />
        <circle className="th" cx={21} cy={92} r={1.4} />
      </>
    ),
  },

  'u-tube': {
    w: 80,
    h: 108,
    anchors: { left: { x: 17, y: 4, dir: -90 }, right: { x: 63, y: 4, dir: -90 } },
    Draw: () => (
      <>
        <path className="gf" d="M10,4 L10,74 A30,30 0 0 0 70,74 L70,4 L56,4 L56,74 A16,16 0 0 1 24,74 L24,4 Z" />
        <path className="ln" d="M10,4 L10,74 A30,30 0 0 0 70,74 L70,4 M24,4 L24,74 A16,16 0 0 0 56,74 L56,4" />
        <Rim x={17} y={4} half={7} />
        <Rim x={63} y={4} half={7} />
        {(
          [
            [17, 70],
            [19, 82],
            [27, 92],
            [38, 97],
            [50, 94],
            [59, 85],
            [63, 72],
            [17, 58],
            [63, 60],
          ] as P[]
        ).map(([x, y]) => (
          <circle key={`${x}-${y}`} className="pc" cx={x} cy={y} r={3} />
        ))}
      </>
    ),
  },

  'delivery-tube': {
    w: 140,
    h: 100,
    anchors: { a: { x: 6, y: 40, dir: 90 }, b: { x: 134, y: 78, dir: -90 } },
    tag: [60, -8],
    Draw: () => (
      <>
        <path
          className="gf"
          d="M3,40 L3,10 Q3,4 9,4 L110,4 Q116,4 116,10 L116,88 Q116,92 120,92 L126,92 Q131,92 131,87 L131,78 L137,78 L137,89 Q137,98 128,98 L118,98 Q110,98 110,90 L110,13 Q110,10 107,10 L12,10 Q9,10 9,13 L9,40 Z"
        />
        <path
          className="ln"
          d="M3,40 L3,10 Q3,4 9,4 L110,4 Q116,4 116,10 L116,88 Q116,92 120,92 L126,92 Q131,92 131,87 L131,78 M9,40 L9,13 Q9,10 12,10 L107,10 Q110,10 110,13 L110,90 Q110,98 118,98 L128,98 Q137,98 137,89 L137,78"
        />
      </>
    ),
  },

  'kipps-apparatus': {
    w: 104,
    h: 190,
    anchors: { tap: { x: 102, y: 104, dir: 0 }, top: { x: 50, y: 6, dir: -90 } },
    Draw: ({ level = 0.6, tone = 'water' }) => (
      <>
        <rect className="gl" x={75} y={101} width={27} height={6} />
        <Liquid d={`${KIPP_BOTTOM} Z`} y0={136} y1={188} level={level} tone={tone} />
        <path className="gl" d={KIPP_BOTTOM} />
        <circle className="gl" cx={50} cy={104} r={26} />
        <polygon className="pc" points="34,116 40,108 47,112 45,121 37,122" />
        <polygon className="pc" points="50,118 56,110 63,113 64,121 55,124" />
        <polygon className="pc" points="42,104 48,99 54,103 51,109" />
        <Liquid d="M26,36 A24,24 0 1 0 74,36 A24,24 0 1 0 26,36 Z" y0={12} y1={60} level={0.4} tone={tone} />
        <circle className="gl" cx={50} cy={36} r={24} />
        <path className="th" d="M46,58 L46,172 M54,58 L54,172" />
        <rect className="fr" x={43} y={58} width={14} height={21} rx={1.5} />
        <rect className="gl" x={43} y={128} width={14} height={7} />
        <rect className="gl" x={44} y={6} width={12} height={8} />
        <g transform="rotate(90 88 104)">
          <Stopcock x={88} y={104} w={6} side={-1} />
        </g>
      </>
    ),
  },

  'hofmann-voltameter': {
    w: 120,
    h: 214,
    anchors: {
      anode: { x: 28, y: 208, dir: 90 },
      cathode: { x: 92, y: 208, dir: 90 },
      reservoir: { x: 60, y: 3, dir: -90 },
    },
    Draw: () => (
      <>
        <rect className="lq t-water" x={22.8} y={76} width={10.4} height={104} />
        <rect className="lq t-water" x={86.8} y={112} width={10.4} height={68} />
        <rect className="lq t-water" x={56.8} y={24} width={6.4} height={156} />
        <rect className="lq t-water" x={22.8} y={176.8} width={74.4} height={8.4} />
        <path className="lq t-water" d="M46.5,24 A15,15 0 0 0 73.5,24 Z" />
        <rect className="gl" x={22} y={176} width={76} height={10} rx={3} />
        <rect className="gl" x={22} y={40} width={12} height={140} />
        <rect className="gl" x={86} y={40} width={12} height={140} />
        <rect className="gl" x={56} y={32} width={8} height={148} />
        <path className="gl" d="M52,5 A15,15 0 1 0 68,5" />
        <path className="gl" d="M26,30 L26,16 L27.2,8 L28.8,8 L30,16 L30,30" />
        <path className="gl" d="M90,30 L90,16 L91.2,8 L92.8,8 L94,16 L94,30" />
        <Stopcock x={28} y={35} w={4} side={-1} />
        <Stopcock x={92} y={35} w={4} />
        <rect className="sd" x={26.5} y={150} width={3} height={24} />
        <rect className="sd" x={90.5} y={150} width={3} height={24} />
        <rect className="rb" x={21} y={186} width={14} height={8} rx={1.5} />
        <rect className="rb" x={85} y={186} width={14} height={8} rx={1.5} />
        <path className="th" d="M28,174 L28,204 M92,174 L92,204" />
        <Term x={28} y={208} tone="red" />
        <Term x={92} y={208} tone="black" />
      </>
    ),
  },

  'vacuum-pump': {
    w: 120,
    h: 80,
    anchors: { inlet: { x: 24, y: 10, dir: -90 } },
    tag: [124, 50],
    Draw: () => (
      <>
        <Barb x={24} y={26} deg={-90} len={16} />
        <rect className="dk" x={14} y={72} width={16} height={5} rx={1} />
        <rect className="dk" x={90} y={72} width={16} height={5} rx={1} />
        <rect className="mt" x={61} y={20} width={6} height={6} />
        <rect className="bd" x={6} y={24} width={108} height={48} rx={7} />
        <circle className="pn" cx={64} cy={13} r={11} />
        <path className="ln" d="M64,13 L70,8" />
        <path className="hair" d="M82,36 L104,36 M82,42 L104,42 M82,48 L104,48 M82,54 L104,54 M82,60 L104,60" />
        <rect className="pn" x={16} y={40} width={18} height={12} rx={2} />
        <circle className="red" cx={25} cy={46} r={2.4} />
        <path className="ln" d="M46,24 L46,72" />
      </>
    ),
  },
};
