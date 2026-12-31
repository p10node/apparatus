/** Vessels and volumetric glassware. */
import type { GlyphSet } from './types.ts';
import { Barb, Liquid, Rim, Socket, Stopcock, Ticks, TicksH, along, f, rad, roundFlask } from './kit.tsx';

const arcPt = (cx: number, cy: number, r: number, deg: number) =>
  `${f(cx + r * Math.cos(rad(deg)))},${f(cy + r * Math.sin(rad(deg)))}`;
/** Clockwise arc from angle a0 to a1 (degrees). */
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) =>
  `M${arcPt(cx, cy, r, a0)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${arcPt(cx, cy, r, a1)}`;

const BEAKER = 'M3,2 Q8,3 9,10 L9,80 Q9,88 17,88 L63,88 Q71,88 71,80 L71,2';
const ERLEN = 'M34,2 L34,30 L7,96 Q3,106 13,106 L71,106 Q81,106 77,96 L50,30 L50,2';
const RBF = roundFlask(42, 72, 40, 8, 14);
const FBF = 'M34,2 L34,30.85 A38,38 0 0 0 21.5,100 L62.5,100 A38,38 0 0 0 50,30.85 L50,2';
const TUBE = 'M5,2 L5,86 A7,7 0 0 0 19,86 L19,2';
const DFLASK = roundFlask(42, 82, 38, 8, 2);
const FILTER = 'M34,2 L34,30 L7,98 Q3,108 13,108 L71,108 Q81,108 77,98 L50,30 L50,2';
const BOTTLE =
  'M22,14 L22,24 Q22,30 14,34 Q6,38 6,48 L6,92 Q6,100 14,100 L50,100 Q58,100 58,92 L58,48 Q58,38 50,34 Q42,30 42,24 L42,14';
const WASH = 'M14,36 Q14,28 22,26 L22,18 L42,18 L42,26 Q50,28 50,36 L50,98 Q50,106 42,106 L22,106 Q14,106 14,98 Z';
const DISH = 'M4,6 Q6,40 45,40 Q84,40 86,6';
const JAR = 'M10,6 L10,98 Q10,104 16,104 L40,104 Q46,104 46,98 L46,6';
const TROUGH = 'M4,4 L4,58 Q4,66 12,66 L188,66 Q196,66 196,58 L196,4';
const CYL = 'M9,2 Q14,3 14,9 L14,116 L36,116 L36,3';
const BUR = 'M10,2 L10,186 Q10,193 13,196 L13,200 L17,200 L17,196 Q20,193 20,186 L20,2';
const VFLASK = 'M29,12 L29,70.65 A28,28 0 0 0 20.6,122 L49.4,122 A28,28 0 0 0 41,70.65 L41,12';
const VPIP =
  'M8,2 L8,84 Q3,92 3,115 Q3,138 8,146 L8,206 L9.3,228 L10.7,228 L12,206 L12,146 Q17,138 17,115 Q17,92 12,84 L12,2';
const GPIP = 'M4.5,2 L4.5,206 L6.3,228 L7.7,228 L9.5,206 L9.5,2';

/** Side neck of a three-neck flask, drawn in a frame rotated about the centre of the bulb (60, 78). */
function SideNeck({ deg }: { deg: number }) {
  return (
    <g transform={`translate(60 78) rotate(${deg})`}>
      <rect className="gf" x={39.5} y={-5} width={13.5} height={10} />
      <path className="ln" d="M39.69,-5 L53,-5 M39.69,5 L53,5" />
      <Socket x={64} y={0} size={14} deg={180} />
    </g>
  );
}

export const vessels: GlyphSet = {
  beaker: {
    w: 76,
    h: 90,
    anchors: { mouth: { x: 40, y: 2, dir: -90 }, spout: { x: 3, y: 2, dir: 180 }, base: { x: 40, y: 88, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={BEAKER} y0={10} y1={88} level={level} tone={tone} />
        <path className="gl" d={BEAKER} />
        <Ticks x={71} y0={76} y1={26} n={6} len={-5} major={5} />
      </>
    ),
  },

  erlenmeyer: {
    w: 84,
    h: 108,
    anchors: {
      neck: { x: 42, y: 2, dir: -90 },
      base: { x: 42, y: 106, dir: 90 },
      grip: { x: 42, y: 16, dir: 0, r: 8 },
    },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={ERLEN} y0={34} y1={106} level={level} tone={tone} />
        <path className="gl" d={ERLEN} />
        <Rim x={42} y={2} half={8} />
        <path className="hair" d="M55,60 L60.5,60 M60,72 L65.5,72 M65,84 L70.5,84" />
      </>
    ),
  },

  'round-bottom-flask': {
    w: 84,
    h: 114,
    anchors: {
      neck: { x: 42, y: 0, dir: -90 },
      base: { x: 42, y: 112, dir: 90 },
      grip: { x: 42, y: 24, dir: 0, r: 8 },
    },
    tag: [88, 78],
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={RBF} y0={34} y1={112} level={level} tone={tone} />
        <path className="gl" d={RBF} />
        <Socket x={42} y={0} />
      </>
    ),
  },

  'flat-bottom-flask': {
    w: 84,
    h: 102,
    anchors: {
      neck: { x: 42, y: 2, dir: -90 },
      base: { x: 42, y: 100, dir: 90 },
      grip: { x: 42, y: 16, dir: 0, r: 8 },
    },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={FBF} y0={34} y1={100} level={level} tone={tone} />
        <path className="gl" d={FBF} />
        <Rim x={42} y={2} half={8} />
      </>
    ),
  },

  'three-neck-flask': {
    w: 120,
    h: 120,
    anchors: {
      center: { x: 60, y: 0, dir: -90 },
      left: { x: f(60 + 64 * Math.cos(rad(-120))), y: f(78 + 64 * Math.sin(rad(-120))), dir: -120 },
      right: { x: f(60 + 64 * Math.cos(rad(-60))), y: f(78 + 64 * Math.sin(rad(-60))), dir: -60 },
      base: { x: 60, y: 118, dir: 90 },
      grip: { x: 60, y: 24, dir: 0, r: 8 },
    },
    tag: [106, 96],
    Draw: ({ level, tone }) => {
      const body = `M100,78 A40,40 0 1 1 20,78 A40,40 0 1 1 100,78 Z`;
      return (
        <>
          <Liquid d={body} y0={40} y1={118} level={level} tone={tone} />
          <circle className="gf" cx={60} cy={78} r={40} />
          <rect className="gf" x={52} y={14} width={16} height={25} />
          <path
            className="ln"
            d={`${arc(60, 78, 40, -52.82, 232.82)} ${arc(60, 78, 40, -112.82, -101.54)} ${arc(60, 78, 40, -78.46, -67.18)} M52,14 L52,38.81 M68,14 L68,38.81`}
          />
          <SideNeck deg={-120} />
          <SideNeck deg={-60} />
          <Socket x={60} y={0} />
        </>
      );
    },
  },

  'test-tube': {
    w: 24,
    h: 95,
    anchors: {
      mouth: { x: 12, y: 2, dir: -90 },
      base: { x: 12, y: 93, dir: 90 },
      grip: { x: 12, y: 22, dir: 0, r: 7 },
    },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={TUBE} y0={10} y1={93} level={level} tone={tone} />
        <path className="gl" d={TUBE} />
        <Rim x={12} y={2} half={7} />
      </>
    ),
  },

  'side-arm-test-tube': {
    w: 46,
    h: 95,
    anchors: {
      mouth: { x: 12, y: 2, dir: -90 },
      arm: { x: f(along([19, 22], 20, 26)[0]), y: f(along([19, 22], 20, 26)[1]), dir: 20 },
      base: { x: 12, y: 93, dir: 90 },
      grip: { x: 12, y: 44, dir: 0, r: 7 },
    },
    Draw: ({ level, tone }) => (
      <>
        <g transform="translate(19 22) rotate(20)">
          <rect className="gl" x={-1} y={-2.5} width={27} height={5} />
        </g>
        <Liquid d={TUBE} y0={10} y1={93} level={level} tone={tone} />
        <path className="gf" d={TUBE} />
        <path className="ln" d="M5,2 L5,86 A7,7 0 0 0 19,86 L19,25.5 M19,19.5 L19,2" />
        <Rim x={12} y={2} half={7} />
      </>
    ),
  },

  'distilling-flask': {
    w: 108,
    h: 122,
    anchors: {
      neck: { x: 42, y: 2, dir: -90 },
      arm: { x: f(along([50, 20], 25, 60)[0]), y: f(along([50, 20], 25, 60)[1]), dir: 25 },
      base: { x: 42, y: 120, dir: 90 },
      grip: { x: 42, y: 36, dir: 0, r: 8 },
    },
    tag: [86, 96],
    Draw: ({ level, tone }) => (
      <>
        <g transform="translate(50 20) rotate(25)">
          <rect className="gl" x={-1} y={-3} width={61} height={6} />
        </g>
        <Liquid d={DFLASK} y0={46} y1={120} level={level} tone={tone} />
        <path className="gf" d={DFLASK} />
        <path className="ln" d={`M34,2 L34,44.85 A38,38 0 1 0 50,44.85 L50,24 M50,16.5 L50,2`} />
        <Rim x={42} y={2} half={8} />
      </>
    ),
  },

  'filter-flask': {
    w: 84,
    h: 110,
    anchors: { neck: { x: 42, y: 2, dir: -90 }, arm: { x: 64, y: 20, dir: 0 }, base: { x: 42, y: 108, dir: 90 } },
    tag: [84, 80],
    Draw: ({ level, tone }) => (
      <>
        <Barb x={50} y={20} deg={0} len={14} />
        <Liquid d={FILTER} y0={34} y1={108} level={level} tone={tone} />
        <path className="gl" d={FILTER} />
        <path className="hair" d="M37,6 L37,29 L11,97 M47,6 L47,29 L73,97" />
        <Rim x={42} y={2} half={8} />
      </>
    ),
  },

  'reagent-bottle': {
    w: 64,
    h: 102,
    anchors: { neck: { x: 32, y: 14, dir: -90 }, base: { x: 32, y: 100, dir: 90 } },
    Draw: ({ level = 0.7, tone = 'amber' }) => (
      <>
        <Liquid d={BOTTLE} y0={40} y1={100} level={level} tone={tone} />
        <path className="gl" d={BOTTLE} />
        <Rim x={32} y={14} half={10} />
        <path className="fr" d="M25,13 L24,6 Q24,2 28,2 L36,2 Q40,2 40,6 L39,13 Z" />
        <rect className="pn" x={15} y={56} width={34} height={24} rx={2} />
        <path className="hair" d="M20,64 L44,64 M20,70 L38,70" />
      </>
    ),
  },

  'wash-bottle': {
    w: 72,
    h: 108,
    anchors: { nozzle: { x: 68, y: 22, dir: 65 } },
    Draw: ({ level = 0.6, tone = 'water' }) => (
      <>
        <Liquid d={WASH} y0={30} y1={106} level={level} tone={tone} />
        <path className="gl" d={WASH} />
        <path className="th" d="M32,18 L32,98" />
        <rect className="bd" x={20} y={10} width={24} height={9} rx={2} />
        <path className="ln" d="M32,10 L32,6 Q32,2 36,2 L52,2 Q58,2 61,7 L68,22" />
      </>
    ),
  },

  'watch-glass': {
    w: 80,
    h: 22,
    anchors: { top: { x: 40, y: 14, dir: -90 }, base: { x: 40, y: 18, dir: 90 } },
    Draw: () => <path className="gl" d="M4,4 Q40,32 76,4 Q40,23 4,4 Z" />,
  },

  'evaporating-dish': {
    w: 90,
    h: 42,
    anchors: { mouth: { x: 45, y: 6, dir: -90 }, base: { x: 45, y: 40, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <path className="pc" d={DISH} />
        <Liquid d={DISH} y0={8} y1={40} level={level} tone={tone} />
        <path className="ln" d={`${DISH} M4,6 L0,3`} />
      </>
    ),
  },

  crucible: {
    w: 52,
    h: 50,
    anchors: { mouth: { x: 26, y: 12, dir: -90 }, base: { x: 26, y: 48, dir: 90 } },
    Draw: ({ variant }) => (
      <>
        <path className="pc" d="M8,12 L14,44 Q15,48 20,48 L32,48 Q37,48 38,44 L44,12" />
        {variant !== 'open' && (
          <>
            <path className="pc" d="M5,11 Q26,1 47,11 Z" />
            <circle className="pc" cx={26} cy={4} r={2.6} />
          </>
        )}
      </>
    ),
  },

  'petri-dish': {
    w: 100,
    h: 28,
    anchors: { mouth: { x: 50, y: 6, dir: -90 } },
    Draw: () => (
      <>
        <rect className="lq t-amber" x={9} y={19} width={82} height={7} />
        <path className="gl" d="M8,12 L8,24 Q8,26 10,26 L90,26 Q92,26 92,24 L92,12" />
        <path className="ln" d="M4,20 L4,8 Q4,6 6,6 L94,6 Q96,6 96,8 L96,20" />
      </>
    ),
  },

  'gas-jar': {
    w: 56,
    h: 106,
    anchors: { mouth: { x: 28, y: 5, dir: -90 }, base: { x: 28, y: 104, dir: 90 } },
    Draw: ({ level, tone, variant }) => (
      <>
        {variant === 'inverted' ? (
          <Liquid d={JAR} y0={104} y1={5} level={level} tone={tone} />
        ) : (
          <Liquid d={JAR} y0={8} y1={104} level={level} tone={tone} />
        )}
        <path className="gl" d={JAR} />
        <path className="ln w2" d="M4,5 L10,5 M46,5 L52,5" />
      </>
    ),
  },

  'water-trough': {
    w: 200,
    h: 68,
    anchors: {
      mouth: { x: 100, y: 4, dir: -90 },
      base: { x: 100, y: 66, dir: 90 },
      floor: { x: 100, y: 64, dir: -90 },
    },
    tag: [190, 80],
    Draw: ({ level = 0.72, tone = 'water' }) => (
      <>
        <Liquid d={TROUGH} y0={4} y1={66} level={level} tone={tone} />
        <path className="gl" d={TROUGH} />
        <path className="ln w2" d="M0,4 L8,4 M192,4 L200,4" />
      </>
    ),
  },

  desiccator: {
    w: 110,
    h: 108,
    anchors: {},
    Draw: () => (
      <>
        <path className="gl" d="M12,50 Q12,14 55,12 Q98,14 98,50" />
        <path className="gl" d="M49,12 L49,7 Q49,2 55,2 Q61,2 61,7 L61,12" />
        <path className="gl" d="M12,56 L14,84 Q16,104 36,104 L74,104 Q94,104 96,84 L98,56" />
        <rect className="fr" x={6} y={50} width={98} height={6} rx={2} />
        <path className="th" d="M15,78 L95,78" strokeDasharray="4 3" />
        {[30, 42, 55, 68, 80].map((x) => (
          <circle key={x} className="ac" cx={x} cy={96} r={3.2} opacity={0.55} />
        ))}
        <path className="pc" d="M40,77 L43,64 L67,64 L70,77 Z" />
      </>
    ),
  },

  // ───────────────────────── Volumetric glassware ─────────────────────────

  'graduated-cylinder': {
    w: 50,
    h: 128,
    anchors: { mouth: { x: 25, y: 3, dir: -90 }, spout: { x: 9, y: 2, dir: 180 }, base: { x: 25, y: 126, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={CYL} y0={12} y1={116} level={level} tone={tone} />
        <path className="gl" d={CYL} />
        <path className="gl" d="M4,126 L8,116 L42,116 L46,126 Z" />
        <Ticks x={36} y0={108} y1={20} n={16} len={-5} major={5} />
      </>
    ),
  },

  burette: {
    w: 34,
    h: 240,
    anchors: {
      top: { x: 15, y: 2, dir: -90 },
      tip: { x: 15, y: 238, dir: 90 },
      grip: { x: 15, y: 70, dir: 0, r: 5 },
    },
    tag: [36, 120],
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={BUR} y0={14} y1={200} level={level} tone={tone} />
        <path className="gl" d={BUR} />
        <path className="gl" d="M13,208 L13,216 L14.2,238 L15.8,238 L17,216 L17,208" />
        <Stopcock x={15} y={204} w={4} />
        <Ticks x={20} y0={14} y1={180} n={26} len={-3.4} major={5} />
      </>
    ),
  },

  'volumetric-pipette': {
    w: 20,
    h: 230,
    anchors: { top: { x: 10, y: 2, dir: -90 }, tip: { x: 10, y: 228, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={VPIP} y0={60} y1={228} level={level} tone={tone} />
        <path className="gl" d={VPIP} />
        <path className="acl" d="M6.5,60 L13.5,60" />
      </>
    ),
  },

  'graduated-pipette': {
    w: 14,
    h: 230,
    anchors: { top: { x: 7, y: 2, dir: -90 }, tip: { x: 7, y: 228, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d={GPIP} y0={20} y1={228} level={level} tone={tone} />
        <path className="gl" d={GPIP} />
        <Ticks x={9.5} y0={20} y1={196} n={23} len={-2.6} major={5} />
      </>
    ),
  },

  dropper: {
    w: 20,
    h: 110,
    anchors: { tip: { x: 10, y: 108, dir: 90 } },
    Draw: ({ level, tone }) => (
      <>
        <Liquid d="M7,26 L7,84 L9.2,108 L10.8,108 L13,84 L13,26" y0={50} y1={108} level={level} tone={tone} />
        <path className="gl" d="M7,26 L7,84 L9.2,108 L10.8,108 L13,84 L13,26" />
        <ellipse className="rb" cx={10} cy={14} rx={8} ry={13} />
      </>
    ),
  },

  micropipette: {
    w: 46,
    h: 150,
    anchors: { tip: { x: 22, y: 146, dir: 90 } },
    Draw: () => (
      <>
        <rect className="dk" x={17} y={1} width={10} height={9} rx={2} />
        <path
          className="bd"
          d="M15,10 L29,10 Q31,10 31,14 L31,58 Q31,66 28,72 L25,104 L19,104 L16,72 Q13,66 13,58 L13,14 Q13,10 15,10 Z"
        />
        <path className="ln" d="M31,16 Q43,14 43,22 Q43,27 38,27" />
        <rect className="pn" x={17} y={24} width={10} height={16} rx={1.5} />
        <path className="hair" d="M19,29 L25,29 M19,32 L25,32 M19,35 L25,35" />
        <polygon className="gl" points="19.5,104 24.5,104 22.7,146 21.3,146" />
      </>
    ),
  },

  'pipette-filler': {
    w: 42,
    h: 66,
    anchors: { socket: { x: 20, y: 64, dir: 90 } },
    Draw: () => (
      <>
        <rect className="rb" x={16} y={38} width={8} height={26} rx={1.5} />
        <rect className="rb" x={23} y={48} width={14} height={6} rx={2} />
        <rect className="rb" x={17} y={0} width={6} height={8} rx={1.5} />
        <circle className="rb" cx={20} cy={24} r={18} />
        <circle className="dk" cx={20} cy={4} r={2} />
        <circle className="dk" cx={20} cy={46} r={2} />
        <circle className="dk" cx={31} cy={51} r={2} />
      </>
    ),
  },

  'gas-syringe': {
    w: 176,
    h: 40,
    anchors: { nozzle: { x: 10, y: 20, dir: 180 }, grip: { x: 60, y: 20, dir: 90, r: 12 } },
    Draw: ({ level = 0.4 }) => {
      const px = 36 + 80 * Math.max(0, Math.min(1, level));
      return (
        <>
          <rect className="gl" x={10} y={17} width={20} height={6} />
          <rect className="gl" x={30} y={8} width={112} height={24} rx={2} />
          <rect className="fr" x={px} y={10} width={142 - px + 4} height={20} rx={1} />
          <rect className="gl" x={146} y={16} width={20} height={8} />
          <rect className="gl" x={166} y={6} width={6} height={28} rx={1.5} />
          <TicksH y={8} x0={40} x1={130} n={19} len={3.2} major={6} />
        </>
      );
    },
  },

  'volumetric-flask': {
    w: 70,
    h: 124,
    anchors: { neck: { x: 35, y: 12, dir: -90 }, base: { x: 35, y: 122, dir: 90 } },
    Draw: ({ level, tone, variant }) => (
      <>
        <Liquid d={VFLASK} y0={40} y1={122} level={level} tone={tone} />
        <path className="gl" d={VFLASK} />
        <path className="acl" d="M27.5,40 L42.5,40" />
        {variant === 'open' ? (
          <path className="ln w2" d="M26.5,12 L43.5,12" />
        ) : (
          <path className="fr" d="M30,12 L29,5 Q29,1 32,1 L38,1 Q41,1 41,5 L40,12 Z" />
        )}
      </>
    ),
  },
};
