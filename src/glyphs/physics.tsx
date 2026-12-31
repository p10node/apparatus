/** Physics: electricity, mechanics, optics. */
import type { ReactNode } from 'react';
import type { Glyph, GlyphSet } from './types.ts';
import { TicksH, Term, Txt, along, f, line } from './kit.tsx';
import type { P } from './kit.tsx';

// ───────────────────────── Galvanometer / ammeter / voltmeter ─────────────────────────

function meter(letter: string, needle: number, zeroCentre = false): Glyph {
  const c: P = [42, 54];
  const ticks: ReactNode[] = [];
  for (let a = -140; a <= -40; a += 20) {
    const p1 = along(c, a, 30);
    const p2 = along(c, a, zeroCentre && a === -90 ? 22 : 25);
    ticks.push(<path key={a} className="th" d={line(p1, p2)} />);
  }
  const n = along(c, needle, 27);
  const s = along(c, -140, 30);
  const e = along(c, -40, 30);
  return {
    w: 84,
    h: 84,
    anchors: { neg: { x: 20, y: 70, dir: 90 }, pos: { x: 64, y: 70, dir: 90 }, a: { x: 20, y: 70, dir: 90 }, b: { x: 64, y: 70, dir: 90 } },
    tag: [88, 20],
    Draw: () => (
      <>
        <rect className="bd" x={2} y={2} width={80} height={80} rx={9} />
        <rect className="pn" x={8} y={8} width={68} height={50} rx={4} />
        <path className="ln" d={`M${f(s[0])},${f(s[1])} A30,30 0 0 1 ${f(e[0])},${f(e[1])}`} />
        {ticks}
        <Txt x={42} y={17} size={11}>
          {letter}
        </Txt>
        <path className="ln w2" d={line(c, n)} />
        <circle className="dk" cx={c[0]} cy={c[1]} r={3} />
        <Term x={20} y={70} tone={zeroCentre ? 'plain' : 'black'} />
        <Term x={64} y={70} tone={zeroCentre ? 'plain' : 'red'} />
        <circle className="th" cx={42} cy={68} r={3} fill="none" />
      </>
    ),
  };
}

function stripAnchors(g: Glyph, keep: string[]): Glyph {
  const anchors: Glyph['anchors'] = {};
  for (const k of keep) anchors[k] = g.anchors[k];
  return { ...g, anchors };
}

// ───────────────────────── Optics: shared by everything that stands on a rider ─────────────────────────
// The optical centre is exactly 90 units above the foot of the holder: foot at y = 126, centre at y = 36.
const RIDER_Y = 126;
const CENTRE_Y = 36;

function RiderStand({ x = 30, top = 72 }: { x?: number; top?: number }) {
  return (
    <>
      <rect className="mt" x={x - 3} y={top} width={6} height={RIDER_Y - 8 - top} />
      <rect className="dk" x={x - 6} y={RIDER_Y - 26} width={12} height={5} rx={1.5} />
      <rect className="mt" x={x - 16} y={RIDER_Y - 8} width={32} height={8} rx={2} />
      <rect className="dk" x={x - 12} y={RIDER_Y - 3} width={24} height={2.5} />
    </>
  );
}

const RIDER = { x: 30, y: RIDER_Y, dir: 90 };
const CENTRE = { x: 30, y: CENTRE_Y, dir: 0 };

export const physics: GlyphSet = {
  // ═════════════════════════ ELECTRICITY ═════════════════════════

  'power-supply': {
    w: 120,
    h: 82,
    anchors: { neg: { x: 36, y: 62, dir: 90 }, pos: { x: 84, y: 62, dir: 90 } },
    tag: [124, 20],
    Draw: ({ on }) => (
      <>
        <rect className="dk" x={12} y={76} width={18} height={5} rx={1.5} />
        <rect className="dk" x={90} y={76} width={18} height={5} rx={1.5} />
        <rect className="bd" x={2} y={4} width={116} height={73} rx={6} />
        <rect className="dk" x={12} y={12} width={42} height={20} rx={2} />
        <rect className={on ? 'ac' : 'pn'} x={16} y={17} width={7} height={10} rx={1} />
        <rect className={on ? 'ac' : 'pn'} x={27} y={17} width={7} height={10} rx={1} />
        <rect className={on ? 'ac' : 'pn'} x={38} y={17} width={7} height={10} rx={1} />
        <circle className="pn" cx={90} cy={26} r={13} />
        <path className="hair" d="M90,26 m-17,0 a17,17 0 0 1 34,0" />
        <path className="ln w2" d="M90,26 L98,18" />
        <circle className={on ? 'red' : 'dk'} cx={66} cy={22} r={2.6} />
        <path className="hair" d="M12,44 L108,44" />
        <Txt x={36} y={52} size={11}>
          −
        </Txt>
        <Txt x={84} y={52} size={11}>
          +
        </Txt>
        <Term x={36} y={62} tone="black" />
        <Term x={84} y={62} tone="red" />
      </>
    ),
  },

  battery: {
    w: 104,
    h: 62,
    anchors: { neg: { x: 22, y: 52, dir: 90 }, pos: { x: 82, y: 52, dir: 90 } },
    tag: [108, 20],
    Draw: () => (
      <>
        <rect className="bd" x={2} y={4} width={100} height={56} rx={5} />
        <rect className="pn" x={9} y={10} width={86} height={30} rx={3} />
        {/* two cells */}
        <rect className="mt" x={14} y={14} width={34} height={22} rx={2} />
        <rect className="red" x={14} y={14} width={8} height={22} rx={2} />
        <rect className="mt" x={52} y={14} width={34} height={22} rx={2} />
        <rect className="red" x={52} y={14} width={8} height={22} rx={2} />
        <rect className="mt" x={48} y={21} width={4} height={8} />
        <rect className="mt" x={86} y={21} width={4} height={8} />
        <path className="ln" d="M14,14 H48 V36 H14 Z M52,14 H86 V36 H52 Z" />
        <Txt x={41} y={25} size={9}>
          +
        </Txt>
        <Txt x={79} y={25} size={9}>
          +
        </Txt>
        <path className="hair" d="M22,52 H82" />
        <Term x={22} y={52} tone="black" />
        <Term x={82} y={52} tone="red" />
      </>
    ),
  },

  ammeter: stripAnchors(meter('A', -62), ['neg', 'pos']),
  voltmeter: stripAnchors(meter('V', -78), ['neg', 'pos']),
  galvanometer: stripAnchors(meter('G', -90, true), ['a', 'b']),

  multimeter: {
    w: 66,
    h: 112,
    anchors: { com: { x: 18, y: 98, dir: 90 }, v: { x: 48, y: 98, dir: 90 } },
    tag: [70, 20],
    Draw: () => {
      const ticks: ReactNode[] = [];
      for (let a = 0; a < 360; a += 40) {
        ticks.push(<path key={a} className="hair" d={line(along([33, 62], a, 18), along([33, 62], a, 21))} />);
      }
      return (
        <>
          <rect className="bd" x={3} y={2} width={60} height={108} rx={8} />
          <rect className="pn" x={10} y={9} width={46} height={22} rx={3} />
          <path className="ln w2" d="M16,24 H22 V16 H16 V24 M26,16 H32 V24 H26 M36,16 V24 M42,16 H50 V24 H42 Z" />
          {ticks}
          <circle className="dk" cx={33} cy={62} r={14} />
          <path className="ln w2" d="M33,62 L40,52" />
          <circle className="pn" cx={33} cy={62} r={4} />
          <rect className="dk" x={12} y={40} width={10} height={5} rx={1.5} />
          <rect className="dk" x={44} y={40} width={10} height={5} rx={1.5} />
          <Term x={18} y={98} tone="black" />
          <Term x={48} y={98} tone="red" />
        </>
      );
    },
  },

  resistor: {
    w: 100,
    h: 52,
    anchors: { a: { x: 16, y: 40, dir: 90 }, b: { x: 84, y: 40, dir: 90 } },
    tag: [104, 14],
    Draw: () => (
      <>
        <rect className="bd" x={2} y={30} width={96} height={21} rx={4} />
        <path className="ln w2" d="M26,15 H16 V38 M74,15 H84 V38" />
        <rect className="pc" x={26} y={4} width={48} height={22} rx={8} />
        <rect className="dk" x={35} y={4} width={4.5} height={22} />
        <rect className="dk" x={43} y={4} width={4.5} height={22} />
        <rect className="red" x={51} y={4} width={4.5} height={22} />
        <rect className="ac" x={62} y={4} width={4.5} height={22} />
        <Term x={16} y={40} tone="plain" />
        <Term x={84} y={40} tone="plain" />
      </>
    ),
  },

  rheostat: {
    w: 150,
    h: 74,
    anchors: {
      a: { x: 13, y: 66, dir: 90 },
      b: { x: 137, y: 66, dir: 90 },
      slider: { x: 143, y: 5, dir: -90 },
    },
    tag: [76, 76],
    Draw: () => {
      const w: ReactNode[] = [];
      for (let x = 24; x < 128; x += 3.4) w.push(<line key={x} className="th" x1={x} y1={34} x2={x + 2} y2={52} />);
      return (
        <>
          <rect className="mt" x={5} y={24} width={16} height={34} rx={2} />
          <rect className="mt" x={129} y={24} width={16} height={34} rx={2} />
          <path className="ln w2" d="M13,58 V66 M137,58 V66" />
          <rect className="pc" x={20} y={30} width={110} height={26} rx={4} />
          {w}
          <path className="ln w2" d="M13,24 V14 M137,24 V14" />
          <path className="ln w3" d="M13,14 H143" />
          <rect className="mt" x={88} y={9} width={20} height={10} rx={2} />
          <rect className="dk" x={94} y={2} width={8} height={7} rx={2} />
          <path className="ln w2" d="M98,19 V34" />
          <Term x={143} y={5} tone="plain" />
          <Term x={13} y={66} tone="plain" />
          <Term x={137} y={66} tone="plain" />
        </>
      );
    },
  },

  switch: {
    w: 100,
    h: 72,
    anchors: { a: { x: 20, y: 60, dir: 90 }, b: { x: 80, y: 60, dir: 90 } },
    tag: [104, 40],
    Draw: ({ on }) => {
      const hinge: P = [20, 34];
      const end = on ? ([80, 34] as P) : along(hinge, -30, 60);
      return (
        <>
          <rect className="bd" x={2} y={46} width={96} height={24} rx={4} />
          <rect className="mt" x={14} y={34} width={12} height={14} rx={2} />
          <rect className="mt" x={74} y={34} width={12} height={14} rx={2} />
          <path className="ln w2" d="M74,40 V34 M86,40 V34" />
          <path className="ln w3" d={line(hinge, end)} />
          <g transform={`rotate(${on ? 0 : -30} ${hinge[0]} ${hinge[1]})`}>
            <rect className="dk" x={hinge[0] + 38} y={hinge[1] - 3} width={24} height={6} rx={2} />
          </g>
          <circle className="mt" cx={hinge[0]} cy={hinge[1]} r={3.4} />
          <Term x={20} y={60} tone="plain" />
          <Term x={80} y={60} tone="plain" />
        </>
      );
    },
  },

  bulb: {
    w: 70,
    h: 100,
    anchors: { a: { x: 18, y: 90, dir: 90 }, b: { x: 52, y: 90, dir: 90 } },
    tag: [74, 30],
    Draw: ({ on }) => (
      <>
        <rect className="bd" x={2} y={76} width={66} height={22} rx={4} />
        <rect className="mt" x={22} y={58} width={26} height={19} rx={2} />
        <path className="th" d="M22,64 H48 M22,70 H48" />
        {on && <circle className="glow" cx={35} cy={30} r={30} />}
        <path className="gl" d="M26,58 C26,50 9,46 9,30 A26,26 0 1 1 61,30 C61,46 44,50 44,58 Z" />
        <path className="ln" d="M30,58 L30,40 M40,58 L40,40" />
        <path className={on ? 'glowl w3' : 'ln w2'} d="M30,40 Q32,32 35,36 Q38,32 40,40" />
        <Term x={18} y={90} tone="plain" />
        <Term x={52} y={90} tone="plain" />
      </>
    ),
  },

  capacitor: {
    w: 62,
    h: 88,
    anchors: { a: { x: 18, y: 76, dir: 90 }, b: { x: 44, y: 76, dir: 90 } },
    tag: [66, 30],
    Draw: () => (
      <>
        <rect className="bd" x={2} y={62} width={58} height={24} rx={4} />
        <path className="ln w2" d="M18,62 V56 M44,62 V56" />
        <path className="mt" d="M12,12 L12,58 L50,58 L50,12 Q31,18 12,12 Z" />
        <ellipse className="mt" cx={31} cy={12} rx={19} ry={5} />
        <rect className="pn" x={12} y={26} width={16} height={26} />
        <rect className="dk" x={40} y={22} width={10} height={36} />
        <Txt x={20} y={39} size={11}>
          −
        </Txt>
        <Txt x={45} y={14} size={9}>
          +
        </Txt>
        <Term x={18} y={76} tone="plain" />
        <Term x={44} y={76} tone="plain" />
      </>
    ),
  },

  coil: {
    w: 112,
    h: 80,
    anchors: { a: { x: 22, y: 68, dir: 90 }, b: { x: 90, y: 68, dir: 90 } },
    tag: [116, 24],
    Draw: () => {
      const w: ReactNode[] = [];
      for (let x = 18; x < 92; x += 5) w.push(<path key={x} className="ln w2" d={`M${x},6 Q${x + 4},26 ${x + 1},46`} />);
      return (
        <>
          <rect className="bd" x={2} y={56} width={108} height={22} rx={4} />
          <rect className="pc" x={14} y={10} width={84} height={32} rx={2} />
          {w}
          <rect className="wd" x={8} y={4} width={8} height={48} rx={2} />
          <rect className="wd" x={96} y={4} width={8} height={48} rx={2} />
          <path className="ln w2" d="M16,50 H22 V68 M96,50 H90 V68" />
          <Term x={22} y={68} tone="plain" />
          <Term x={90} y={68} tone="plain" />
        </>
      );
    },
  },

  'bar-magnet': {
    w: 130,
    h: 32,
    anchors: {},
    tag: [134, 16],
    Draw: () => (
      <>
        <rect className="red" x={2} y={3} width={63} height={26} />
        <rect className="pn" x={65} y={3} width={63} height={26} />
        <rect className="ln w2" x={2} y={3} width={126} height={26} rx={2} />
        <path className="ln" d="M65,3 V29" />
        <Txt x={33} y={16} size={13}>
          N
        </Txt>
        <Txt x={97} y={16} size={13}>
          S
        </Txt>
      </>
    ),
  },

  compass: {
    w: 72,
    h: 72,
    anchors: {},
    tag: [76, 14],
    Draw: () => {
      const ticks: ReactNode[] = [];
      for (let a = 0; a < 360; a += 30) {
        ticks.push(<path key={a} className="hair" d={line(along([36, 36], a, 25), along([36, 36], a, a % 90 === 0 ? 20 : 22))} />);
      }
      return (
        <>
          <circle className="bd" cx={36} cy={36} r={34} />
          <circle className="pn" cx={36} cy={36} r={28} />
          <circle className="th" cx={36} cy={36} r={28} />
          {ticks}
          <g transform="rotate(25 36 36)">
            <path className="red" d="M36,10 L41,36 L31,36 Z" />
            <path className="pn" d="M36,62 L41,36 L31,36 Z" />
            <path className="ln" d="M36,10 L41,36 L36,62 L31,36 Z" />
          </g>
          <circle className="dk" cx={36} cy={36} r={2.4} />
        </>
      );
    },
  },

  'connecting-wire': {
    w: 140,
    h: 58,
    anchors: { a: { x: 14, y: 56, dir: 90 }, b: { x: 126, y: 56, dir: 90 } },
    tag: [70, 14],
    Draw: () => (
      <>
        <path className="ln w3" d="M14,16 C14,-2 126,-2 126,16" />
        <rect className="red" x={9} y={14} width={10} height={18} rx={3} />
        <rect className="dk" x={9} y={14} width={10} height={18} rx={3} />
        <rect className="mt" x={11.5} y={32} width={5} height={22} />
        <path className="mt" d="M11.5,52 Q14,58 16.5,52 Z" />
        <rect className="red" x={121} y={14} width={10} height={18} rx={3} />
        <rect className="mt" x={123.5} y={32} width={5} height={22} />
        <path className="mt" d="M123.5,52 Q126,58 128.5,52 Z" />
        <path className="th" d="M9,20 H19 M121,20 H131" />
      </>
    ),
  },

  oscilloscope: {
    w: 132,
    h: 108,
    anchors: { ch1: { x: 30, y: 92, dir: 90 }, gnd: { x: 64, y: 92, dir: 90 } },
    tag: [136, 20],
    Draw: () => {
      const g: ReactNode[] = [];
      for (let i = 1; i < 4; i++) g.push(<path key={'v' + i} className="hair" d={`M${12 + i * 16.5},12 V70`} />);
      for (let i = 1; i < 4; i++) g.push(<path key={'h' + i} className="hair" d={`M12,${12 + i * 14.5} H78`} />);
      return (
        <>
          <rect className="dk" x={12} y={102} width={18} height={5} rx={1.5} />
          <rect className="dk" x={102} y={102} width={18} height={5} rx={1.5} />
          <rect className="bd" x={2} y={2} width={128} height={101} rx={6} />
          <rect className="dk" x={9} y={9} width={74} height={66} rx={4} />
          <rect className="pn" x={12} y={12} width={68} height={60} rx={2} />
          {g}
          <path className="acl w2" d="M12,42 C21,12 33,12 41,42 S61,72 70,42 S76,26 80,36" />
          {[24, 52].map((y) => (
            <g key={y}>
              <circle className="pn" cx={106} cy={y} r={9} />
              <path className="ln w2" d={`M106,${y} L111,${y - 5}`} />
            </g>
          ))}
          <circle className="dk" cx={92} cy={76} r={3} />
          <circle className="dk" cx={106} cy={76} r={3} />
          <circle className="dk" cx={120} cy={76} r={3} />
          <path className="hair" d="M10,82 H122" />
          <Txt x={30} y={84} size={8}>
            CH1
          </Txt>
          <Term x={30} y={92} tone="plain" />
          <Term x={64} y={92} tone="black" />
        </>
      );
    },
  },

  electroscope: {
    w: 80,
    h: 110,
    anchors: {},
    tag: [84, 30],
    Draw: () => (
      <>
        <path className="gl" d="M16,42 L16,94 Q16,106 28,106 L52,106 Q64,106 64,94 L64,42 Z" />
        <rect className="wd" x={28} y={30} width={24} height={12} rx={2} />
        <path className="ln w2" d="M40,12 V68" />
        <ellipse className="mt" cx={40} cy={10} rx={18} ry={4} />
        <path className="ln w2" d="M40,68 L30,92 M40,68 L50,92" />
        <circle className="mt" cx={40} cy={68} r={2.6} />
        <path className="hair" d="M21,46 V90" />
      </>
    ),
  },

  electrodes: {
    w: 14,
    h: 122,
    anchors: { terminal: { x: 7, y: 5, dir: -90 }, tip: { x: 7, y: 120, dir: 90 } },
    tag: [20, 60],
    Draw: () => (
      <>
        <rect className="dk" x={3} y={10} width={8} height={36} rx={2} />
        <path className="mt" d="M3,46 H11 V114 Q11,120 7,120 Q3,120 3,114 Z" />
        <path className="th" d="M7,50 V112" />
        <Term x={7} y={5} tone="plain" />
      </>
    ),
  },

  // ═════════════════════════ MECHANICS ═════════════════════════

  'pendulum-bob': {
    w: 30,
    h: 40,
    anchors: { eye: { x: 15, y: 2, dir: -90 } },
    tag: [34, 24],
    Draw: () => (
      <>
        <circle className="ln w2" cx={15} cy={6} r={4} />
        <circle className="mt" cx={15} cy={27} r={12} />
        <rect className="mt" x={12} y={11} width={6} height={4} />
        <path className="th" d="M8,24 A8,8 0 0 1 14,18" />
      </>
    ),
  },

  spring: {
    w: 28,
    h: 110,
    anchors: { top: { x: 14, y: 2, dir: -90 }, bottom: { x: 14, y: 106, dir: 90 } },
    tag: [32, 50],
    Draw: () => {
      const pts: [number, number][] = [[14, 12]];
      for (let i = 0; i < 12; i++) pts.push([i % 2 ? 3 : 25, 18 + i * 6]);
      pts.push([14, 92]);
      return (
        <>
          <circle className="ln w2" cx={14} cy={6} r={4} />
          <path className="ln w2" d={line(...pts)} />
          <path className="ln w2" d="M14,92 V95 Q8,95 8,100 A6,6 0 0 0 20,100 V96" />
        </>
      );
    },
  },

  'slotted-masses': {
    w: 44,
    h: 74,
    anchors: { hook: { x: 22, y: 2, dir: -90 } },
    tag: [48, 40],
    Draw: () => (
      <>
        <circle className="ln w2" cx={22} cy={6} r={4} />
        <rect className="mt" x={20} y={10} width={4} height={60} />
        <rect className="mt" x={9} y={62} width={26} height={6} rx={1.5} />
        {[53, 44, 35, 26].map((y, i) => (
          <g key={y}>
            <rect className="mt" x={4} y={y} width={36} height={9} rx={1.5} />
            <rect className="dk" x={i % 2 ? 32 : 4} y={y + 3} width={8} height={3} />
          </g>
        ))}
      </>
    ),
  },

  pulley: {
    w: 60,
    h: 74,
    anchors: {
      mount: { x: 30, y: 2, dir: -90 },
      left: { x: 8, y: 50, dir: 90 },
      right: { x: 52, y: 50, dir: 90 },
    },
    tag: [58, 8],
    Draw: () => (
      <>
        <circle className="mt" cx={30} cy={50} r={22} />
        <circle className="th" cx={30} cy={50} r={17} />
        <circle className="ln" cx={30} cy={50} r={22} />
        <path className="bd" d="M26,16 H34 V50 H26 Z" />
        <circle className="ln w2" cx={30} cy={6} r={4} />
        <path className="ln w2" d="M30,10 V16" />
        <circle className="dk" cx={30} cy={50} r={4.5} />
      </>
    ),
  },

  'inclined-plane': {
    w: 284,
    h: 130,
    anchors: {
      track: { x: 136.2, y: 61.5, dir: -110 },
      low: { x: 14, y: 106, dir: -110 },
      high: { x: 258.3, y: 17.1, dir: -110 },
    },
    tag: [200, 70],
    Draw: () => {
      const lo: P = [14, 106];
      const hi = along(lo, -20, 260);
      const lo2 = along(lo, -20, 0, -8);
      const hi2 = along(lo, -20, 260, -8);
      const ticks: ReactNode[] = [];
      for (let i = 1; i < 26; i++) {
        const q = along(lo, -20, i * 10, 0);
        const q2 = along(lo, -20, i * 10, i % 5 === 0 ? 6 : 3);
        ticks.push(<path key={i} className="hair" d={line(q, q2)} />);
      }
      return (
        <>
          <rect className="wd" x={0} y={118} width={284} height={10} rx={2} />
          <path className="wd" d="M236,118 L236,33.7 L256,26.4 L256,118 Z" />
          <path className="wd" d={`M${f(lo[0])},${f(lo[1])} L${f(hi[0])},${f(hi[1])} L${f(hi2[0])},${f(hi2[1])} L${f(lo2[0])},${f(lo2[1])} Z`} />
          <path className="ln w2" d={line(lo, hi)} />
          {ticks}
          <rect className="mt" x={6} y={108} width={16} height={10} rx={2} />
          <circle className="dk" cx={14} cy={112} r={2.6} />
        </>
      );
    },
  },

  'dynamics-cart': {
    w: 70,
    h: 32,
    anchors: { wheels: { x: 35, y: 30, dir: 90 } },
    tag: [74, 10],
    Draw: () => (
      <>
        <path className="bd" d="M2,6 H68 V20 H2 Z" />
        <rect className="mt" x={0} y={10} width={5} height={4} rx={1} />
        <rect className="dk" x={26} y={0} width={18} height={6} rx={1.5} />
        <circle className="rb" cx={16} cy={24} r={6} />
        <circle className="rb" cx={54} cy={24} r={6} />
        <circle className="mt" cx={16} cy={24} r={2} />
        <circle className="mt" cx={54} cy={24} r={2} />
      </>
    ),
  },

  photogate: {
    w: 150,
    h: 110,
    anchors: { beam: { x: 24, y: 36, dir: 0 } },
    tag: [60, 100],
    Draw: () => (
      <>
        <rect className="mt" x={2} y={98} width={44} height={8} rx={2} />
        <rect className="mt" x={20} y={62} width={8} height={36} />
        <path className="bd" d="M6,64 V18 Q6,14 10,14 H16 V54 H32 V14 H38 Q42,14 42,18 V64 Z" />
        <circle className="dk" cx={16} cy={36} r={2.6} />
        <circle className="red" cx={32} cy={36} r={2.6} />
        <path className="th dash" d="M17,36 H31" />
        <path className="ln w2" d="M42,58 C70,58 56,84 86,84" />
        <rect className="bd" x={86} y={60} width={60} height={46} rx={5} />
        <rect className="pn" x={92} y={66} width={48} height={20} rx={2} />
        <path className="ln w2" d="M98,80 H104 V72 H98 V80 M108,72 H114 V80 H108 M120,72 V80 M126,72 H134 V80 H126 Z" />
        <circle className="dk" cx={102} cy={96} r={4} />
        <circle className="dk" cx={118} cy={96} r={4} />
        <circle className="red" cx={134} cy={96} r={4} />
      </>
    ),
  },

  lever: {
    w: 240,
    h: 78,
    anchors: { left: { x: 20, y: 32, dir: 90 }, right: { x: 220, y: 32, dir: 90 } },
    tag: [120, 80],
    Draw: () => (
      <>
        <rect className="bd" x={70} y={68} width={100} height={8} rx={2} />
        <path className="bd" d="M120,32 L102,68 L138,68 Z" />
        <rect className="wd" x={4} y={20} width={232} height={12} rx={2} />
        {Array.from({ length: 11 }, (_, i) => (
          <circle key={i} className="ln" cx={20 + i * 20} cy={26} r={2} />
        ))}
        <circle className="dk" cx={120} cy={26} r={3.2} />
      </>
    ),
  },

  // ═════════════════════════ OPTICS ═════════════════════════

  'optical-bench': {
    w: 520,
    h: 34,
    anchors: { rail: { x: 0, y: 0, dir: -90 } },
    tag: [260, 40],
    Draw: () => (
      <>
        <rect className="dk" x={40} y={22} width={34} height={12} rx={2} />
        <rect className="dk" x={446} y={22} width={34} height={12} rx={2} />
        <rect className="mt" x={0} y={0} width={520} height={24} rx={2} />
        <rect className="pn" x={4} y={3} width={512} height={14} />
        <TicksH y={3} x0={8} x1={512} n={101} len={3} major={10} />
      </>
    ),
  },

  'convex-lens': {
    w: 60,
    h: RIDER_Y,
    anchors: { rider: RIDER, center: CENTRE },
    tag: [50, 8],
    Draw: () => (
      <>
        <RiderStand top={70} />
        <rect className="bd" x={21} y={2} width={18} height={68} rx={4} />
        <path className="gl" d="M30,5 Q44,36 30,67 Q16,36 30,5 Z" />
      </>
    ),
  },

  'concave-lens': {
    w: 60,
    h: RIDER_Y,
    anchors: { rider: RIDER, center: CENTRE },
    tag: [50, 8],
    Draw: () => (
      <>
        <RiderStand top={70} />
        <rect className="bd" x={21} y={2} width={18} height={68} rx={4} />
        <path className="gl" d="M23,5 H37 Q31,36 37,67 H23 Q29,36 23,5 Z" />
      </>
    ),
  },

  'light-source': {
    w: 84,
    h: RIDER_Y,
    anchors: { rider: RIDER, center: CENTRE, beam: { x: 64, y: CENTRE_Y, dir: 0 } },
    tag: [70, 8],
    Draw: ({ on }) => (
      <>
        <RiderStand top={58} />
        <rect className="mt" x={18} y={6} width={20} height={8} rx={1.5} />
        <path className="th" d="M22,6 V14 M28,6 V14 M34,6 V14" />
        <rect className="bd" x={4} y={14} width={54} height={44} rx={4} />
        <rect className="mt" x={58} y={22} width={6} height={28} rx={1.5} />
        <circle className={on ? 'ac' : 'pn'} cx={31} cy={36} r={7} />
        {on && (
          <>
            <path className="acl w2" d="M68,36 H82" />
            <path className="acl w2" d="M68,30 L80,23" />
            <path className="acl w2" d="M68,42 L80,49" />
          </>
        )}
      </>
    ),
  },

  screen: {
    w: 60,
    h: RIDER_Y,
    anchors: { rider: RIDER, center: CENTRE },
    tag: [50, 8],
    Draw: () => (
      <>
        <RiderStand top={72} />
        <path className="dk" d="M38,4 L42,6 L42,70 L38,66 Z" />
        <path className="pn" d="M22,8 L38,4 L38,66 L22,70 Z" />
        <path className="hair" d="M26,37 L34,35" />
        <path className="hair" d="M30,22 L30,50" />
      </>
    ),
  },

  'diffraction-grating': {
    w: 60,
    h: RIDER_Y,
    anchors: { rider: RIDER, center: CENTRE },
    tag: [50, 8],
    Draw: () => {
      const l: ReactNode[] = [];
      for (let x = 23; x < 38; x += 1.8) l.push(<path key={x} className="th" d={`M${f(x)},10 V62`} />);
      return (
        <>
          <RiderStand top={70} />
          <rect className="bd" x={16} y={4} width={28} height={64} rx={3} />
          <rect className="gl" x={21} y={9} width={18} height={54} />
          {l}
        </>
      );
    },
  },

  prism: {
    w: 90,
    h: 80,
    anchors: {},
    tag: [86, 70],
    Draw: () => (
      <>
        <path className="gl" d="M45,4.7 L85,74 H5 Z" />
        <path className="hair" d="M45,20 L72,67 H18 Z" />
      </>
    ),
  },

  'plane-mirror': {
    w: 46,
    h: 88,
    anchors: {},
    tag: [48, 10],
    Draw: () => {
      const h: ReactNode[] = [];
      for (let y = 8; y < 74; y += 7) h.push(<path key={y} className="th" d={`M22,${y} L12,${y + 8}`} />);
      return (
        <>
          <rect className="mt" x={8} y={76} width={34} height={8} rx={2} />
          <rect className="mt" x={19} y={70} width={10} height={8} />
          <rect className="pn" x={22} y={4} width={5} height={68} />
          {h}
          <path className="ln w3" d="M27,4 V72" />
          <path className="ln" d="M22,4 V72" />
        </>
      );
    },
  },

  'glass-block': {
    w: 100,
    h: 62,
    anchors: {},
    tag: [102, 30],
    Draw: () => (
      <>
        <path className="gl" d="M84,20 L98,8 V48 L84,60 Z" />
        <path className="gl" d="M4,20 L18,8 H98 L84,20 Z" />
        <rect className="gl" x={4} y={20} width={80} height={40} />
        <path className="hair" d="M10,26 V54" />
      </>
    ),
  },

  laser: {
    w: 170,
    h: 28,
    anchors: { beam: { x: 106, y: 17, dir: 0 } },
    tag: [50, 34],
    Draw: ({ on }) => (
      <>
        {on && <path className="acl w2" d="M106,17 H168" />}
        <rect className="bd" x={2} y={6} width={92} height={22} rx={5} />
        <rect className="mt" x={94} y={9} width={12} height={16} rx={2} />
        <path className="th" d="M70,6 V28 M74,6 V28" />
        <circle className={on ? 'red' : 'dk'} cx={22} cy={3} r={3} />
        <circle className="ln" cx={22} cy={3} r={3} />
        <circle className="dk" cx={106} cy={17} r={1.6} />
      </>
    ),
  },
};
