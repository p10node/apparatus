/** Heating, supports & clamps, thermometers. */
import type { GlyphSet } from './types.ts';
import { Barb, Flame, Liquid, Ticks } from './kit.tsx';

const LAMP =
  'M14,72 Q6,72 6,62 Q6,46 22,40 L28,38 L28,32 L42,32 L42,38 L48,40 Q64,46 64,62 Q64,72 56,72 Z';
const THERMO = 'M3.5,6 Q3.5,2 6,2 Q8.5,2 8.5,6 L8.5,157.67 A5,5 0 1 1 3.5,157.67 Z';

export const bench: GlyphSet = {
  // ───────────────────────── Heating ─────────────────────────

  'bunsen-burner': {
    w: 70,
    h: 106,
    anchors: { flame: { x: 35, y: 4, dir: -90 }, gas: { x: 61, y: 88, dir: 0 } },
    tag: [8, 70],
    Draw: ({ on }) => (
      <>
        {on && <Flame x={35} y={36} h={34} w={14} />}
        <Barb x={41} y={88} deg={0} len={20} />
        <rect className="mt" x={29} y={36} width={12} height={58} />
        <rect className="mt" x={26.5} y={72} width={17} height={13} rx={1.5} />
        <circle className="sd" cx={35} cy={78.5} r={2.4} />
        <path className="mt" d="M8,104 L62,104 L55,93 L15,93 Z" />
      </>
    ),
  },

  'alcohol-lamp': {
    w: 70,
    h: 74,
    anchors: { flame: { x: 35, y: 2, dir: -90 } },
    tag: [70, 58],
    Draw: ({ on, level = 0.55 }) => (
      <>
        {on && <Flame x={35} y={22} h={20} w={10} />}
        <Liquid d={LAMP} y0={42} y1={72} level={level} tone="violet" />
        <path className="gl" d={LAMP} />
        <path className="th" d="M35,32 L35,58 Q35,66 28,66" />
        <rect className="pn" x={33} y={21} width={4} height={7} />
        <rect className="mt" x={28} y={27} width={14} height={6} rx={1} />
      </>
    ),
  },

  'hot-plate-stirrer': {
    w: 130,
    h: 66,
    anchors: { plate: { x: 65, y: 2, dir: -90 } },
    tag: [134, 40],
    Draw: ({ on }) => (
      <>
        <rect className="dk" x={14} y={60} width={16} height={4} rx={1} />
        <rect className="dk" x={100} y={60} width={16} height={4} rx={1} />
        <path className="bd" d="M8,10 L122,10 L128,56 Q128,60 124,60 L6,60 Q2,60 2,56 Z" />
        <rect className="pc" x={10} y={2} width={110} height={8} rx={2} />
        <circle className="pn" cx={38} cy={36} r={9.5} />
        <path className="ln" d="M38,36 L38,28.5" />
        <circle className="pn" cx={92} cy={36} r={9.5} />
        <path className="ln" d="M92,36 L97.5,31" />
        <circle className={on ? 'red' : 'dk'} cx={65} cy={30} r={2.4} />
        <path className="hair" d="M58,42 L72,42 M58,46 L72,46" />
      </>
    ),
  },

  'heating-mantle': {
    w: 124,
    h: 82,
    anchors: { well: { x: 62, y: 58, dir: -90 } },
    tag: [128, 50],
    Draw: ({ on }) => (
      <>
        <path
          className="bd"
          d="M8,14 L18,14 A44,44 0 0 0 106,14 L116,14 Q120,14 120,18 L122,74 Q122,80 116,80 L8,80 Q2,80 2,74 L4,18 Q4,14 8,14 Z"
        />
        <path className="th" d="M13,17 A49,49 0 0 0 111,17" strokeDasharray="3 3" />
        <circle className="pn" cx={104} cy={68} r={6} />
        <path className="ln" d="M104,68 L104,63.5" />
        <circle className={on ? 'red' : 'dk'} cx={20} cy={68} r={2.4} />
      </>
    ),
  },

  'water-bath': {
    w: 150,
    h: 86,
    anchors: { bath: { x: 60, y: 58, dir: -90 } },
    tag: [154, 50],
    Draw: ({ level = 0.72 }) => (
      <>
        <path className="bd" d="M4,10 L146,10 L146,80 Q146,84 142,84 L8,84 Q4,84 4,80 Z" />
        <path className="pn" d="M12,10 L12,58 L108,58 L108,10" />
        <Liquid d="M12,10 L12,58 L108,58 L108,10 Z" y0={10} y1={58} level={level} tone="water" />
        <path className="ln" d="M12,10 L12,58 L108,58 L108,10" />
        <rect className="pn" x={114} y={18} width={26} height={58} rx={2} />
        <rect className="dk" x={119} y={24} width={16} height={9} rx={1} />
        <circle className="pn" cx={127} cy={50} r={7} />
        <path className="ln" d="M127,50 L131,46.5" />
        <path className="ln w2" d="M2,10 L148,10" />
      </>
    ),
  },

  tripod: {
    w: 100,
    h: 112,
    anchors: { top: { x: 50, y: 2, dir: -90 }, under: { x: 50, y: 10, dir: 90 } },
    tag: [102, 70],
    Draw: () => (
      <>
        <polygon className="mt" points="17,7 23,7 10,110 4,110" />
        <polygon className="mt" points="77,7 83,7 96,110 90,110" />
        <rect className="mt" x={14} y={2} width={72} height={5.5} rx={2} />
      </>
    ),
  },

  'wire-gauze': {
    w: 104,
    h: 18,
    anchors: { top: { x: 52, y: 9, dir: -90 }, seat: { x: 52, y: 9, dir: 90 } },
    tag: [108, 9],
    Draw: () => (
      <>
        <polygon className="mt" points="16,2 102,2 88,16 2,16" />
        <path
          className="hair"
          d="M30,2 L16,16 M44,2 L30,16 M58,2 L44,16 M72,2 L58,16 M86,2 L72,16 M11,6.6 L97.4,6.6 M6.6,11.3 L92.7,11.3"
        />
        <ellipse className="pc" cx={52} cy={9} rx={22} ry={5} />
      </>
    ),
  },

  'clay-triangle': {
    w: 102,
    h: 20,
    anchors: { top: { x: 51, y: 11, dir: -90 }, seat: { x: 51, y: 11, dir: 90 } },
    tag: [106, 10],
    Draw: () => (
      <>
        <path className="ln" d="M1,18 L10,15 L51,2 L92,15 L101,18 M10,15 L92,15" />
        <polygon className="pc" points="17.4,10.6 45.4,2 46.6,5.8 18.6,14.4" />
        <polygon className="pc" points="56.6,2 84.6,10.6 83.4,14.4 55.4,5.8" />
        <rect className="pc" x={22} y={13} width={58} height={4} rx={1} />
      </>
    ),
  },

  'stir-bar': {
    w: 44,
    h: 16,
    anchors: {},
    Draw: () => (
      <>
        <rect className="pn" x={2} y={3} width={40} height={10} rx={5} />
        <rect className="pn" x={19.5} y={1.5} width={5} height={13} rx={1.5} />
      </>
    ),
  },

  'boiling-chips': {
    w: 56,
    h: 30,
    anchors: {},
    Draw: () => (
      <>
        <polygon className="pc" points="6,22 10,14 18,13 22,20 16,27 8,27" />
        <polygon className="pc" points="24,12 30,5 38,7 39,15 31,18" />
        <polygon className="pc" points="30,24 37,19 45,22 43,28 33,28" />
        <polygon className="pc" points="42,10 48,6 53,11 50,17 44,16" />
        <path className="hair" d="M12,18 L15,21 M31,10 L34,12 M38,24 L40,25" />
      </>
    ),
  },

  // ───────────────────────── Supports & clamps ─────────────────────────

  'retort-stand': {
    w: 110,
    h: 330,
    anchors: { rod: { x: 18.5, y: 0, dir: -90 }, plate: { x: 62, y: 318, dir: -90 } },
    tag: [8, 300],
    // variant 'tall': the rod is 180 longer at the top (for tall rigs such as a Soxhlet).
    Draw: ({ variant }) => (
      <>
        <rect className="mt" x={16} y={variant === 'tall' ? -180 : 0} width={5} height={variant === 'tall' ? 498 : 318} rx={1.5} />
        <rect className="mt" x={0} y={318} width={110} height={12} rx={2.5} />
      </>
    ),
  },

  clamp: {
    w: 122,
    h: 40,
    anchors: { boss: { x: 9, y: 20, dir: 180 }, jaw: { x: 104, y: 20, dir: 0 } },
    Draw: () => (
      <>
        <rect className="mt" x={18} y={17} width={62} height={6} />
        <rect className="mt" x={0} y={8} width={18} height={24} rx={2} />
        <circle className="dk" cx={9} cy={14} r={2.6} />
        <circle className="dk" cx={9} cy={26} r={2.6} />
        <path className="ln w3" d="M80,17 Q98,4 118,6" />
        <path className="ln w3" d="M80,23 Q98,36 118,34" />
        <path className="wd" d="M98,7.5 Q108,5.5 117,6.5 L117,9.5 Q108,8.5 99,10.5 Z" />
        <path className="wd" d="M98,32.5 Q108,34.5 117,33.5 L117,30.5 Q108,31.5 99,29.5 Z" />
        <rect className="dk" x={62} y={6} width={4} height={11} />
        <rect className="dk" x={57} y={3} width={14} height={4} rx={1.5} />
      </>
    ),
  },

  'ring-clamp': {
    w: 122,
    h: 32,
    anchors: { boss: { x: 9, y: 16, dir: 180 }, ring: { x: 88, y: 16, dir: -90 } },
    Draw: () => (
      <>
        <rect className="mt" x={18} y={13} width={42} height={6} />
        <rect className="mt" x={0} y={4} width={18} height={24} rx={2} />
        <circle className="dk" cx={9} cy={10} r={2.6} />
        <circle className="dk" cx={9} cy={22} r={2.6} />
        <ellipse className="ln w3" cx={88} cy={16} rx={30} ry={9} />
      </>
    ),
  },

  'burette-clamp': {
    w: 130,
    h: 44,
    anchors: { boss: { x: 65, y: 22, dir: 90 }, jaw: { x: 22, y: 22, dir: 180 } },
    Draw: () => (
      <>
        <path className="ln w3" d="M56,16 Q36,5 12,10 M56,28 Q36,39 12,34" />
        <path className="ln w3" d="M74,16 Q94,5 118,10 M74,28 Q94,39 118,34" />
        <circle className="rb" cx={13} cy={11} r={3.4} />
        <circle className="rb" cx={13} cy={33} r={3.4} />
        <circle className="rb" cx={117} cy={11} r={3.4} />
        <circle className="rb" cx={117} cy={33} r={3.4} />
        <rect className="mt" x={56} y={8} width={18} height={28} rx={2} />
        <circle className="dk" cx={65} cy={22} r={3.2} />
      </>
    ),
  },

  'lab-jack': {
    w: 112,
    h: 82,
    anchors: { top: { x: 55, y: 4, dir: -90 } },
    tag: [114, 44],
    Draw: () => (
      <>
        <path className="ln w3" d="M16,11 L94,70 M94,11 L16,70" />
        <path className="th" d="M30,40.5 L102,40.5" />
        <rect className="dk" x={100} y={34} width={9} height={13} rx={2} />
        <circle className="sd" cx={55} cy={40.5} r={2.8} />
        <rect className="mt" x={6} y={4} width={98} height={7} rx={1.5} />
        <rect className="mt" x={6} y={70} width={98} height={8} rx={1.5} />
      </>
    ),
  },

  'test-tube-rack': {
    w: 130,
    h: 68,
    anchors: { slots: { x: 65, y: 14, dir: -90 } },
    Draw: () => (
      <>
        {[28, 52, 78, 102].map((x, i) => (
          <g key={x}>
            {i < 3 && <rect className={`lq t-${['water', 'pink', 'amber'][i]}`} x={x - 5} y={34} width={10} height={18} />}
            <path className="gl" d={`M${x - 6},2 L${x - 6},50 A6,6 0 0 0 ${x + 6},50 L${x + 6},2`} />
          </g>
        ))}
        <rect className="wd" x={8} y={14} width={6} height={50} />
        <rect className="wd" x={116} y={14} width={6} height={50} />
        <rect className="wd" x={4} y={14} width={122} height={7} rx={1.5} />
        <rect className="wd" x={4} y={56} width={122} height={8} rx={1.5} />
      </>
    ),
  },

  'test-tube-holder': {
    w: 152,
    h: 30,
    anchors: { jaw: { x: 141, y: 15, dir: 0 } },
    Draw: () => (
      <>
        <polygon className="wd" points="2,8 96,11 132,5 148,6 148,9 134,13 96,15 2,14" />
        <polygon className="wd" points="2,16 96,15 134,17 148,21 148,24 132,25 96,19 2,22" />
        <circle className="ln" cx={96} cy={15} r={5} />
        <circle className="hair" cx={141} cy={15} r={6} strokeDasharray="2 2" />
      </>
    ),
  },

  'crucible-tongs': {
    w: 160,
    h: 44,
    anchors: { jaw: { x: 150, y: 22, dir: 0 } },
    Draw: () => (
      <>
        <circle className="ln w3" cx={12} cy={10} r={8} />
        <circle className="ln w3" cx={12} cy={34} r={8} />
        <path className="ln w3" d="M20,12 L92,22 Q125,27 140,16 L154,14" />
        <path className="ln w3" d="M20,32 L92,22 Q125,17 140,28 L154,30" />
        <circle className="sd" cx={92} cy={22} r={2.8} />
      </>
    ),
  },

  'cork-ring': {
    w: 90,
    h: 20,
    anchors: { top: { x: 45, y: 8, dir: -90 } },
    Draw: () => (
      <>
        <path className="wd" d="M6,18 Q2,18 4,12 L10,4 Q11,2 14,2 L76,2 Q79,2 80,4 L86,12 Q88,18 84,18 Z" />
        <path className="th" d="M16,2 Q45,15 74,2" />
      </>
    ),
  },

  // ───────────────────────── Thermometers ─────────────────────────

  thermometer: {
    w: 12,
    h: 168,
    anchors: { bulb: { x: 6, y: 167, dir: 90 }, stem: { x: 6, y: 100, dir: 90 } },
    tag: [16, 40],
    Draw: ({ level = 0.45 }) => {
      const top = 150 - 130 * Math.max(0, Math.min(1, level));
      return (
        <>
          <path className="gl" d={THERMO} />
          <rect className="red" x={5.1} y={top} width={1.8} height={158 - top} />
          <circle className="red" cx={6} cy={162} r={3.3} />
          <Ticks x={8.5} y0={20} y1={140} n={25} len={-2.2} major={5} />
        </>
      );
    },
  },
};
