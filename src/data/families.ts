import type { FamilyDef, FamilyId } from './types.ts';

/**
 * The ten connection types. Each is a "grammar" for mating two kinds of port (see MATES in mates.ts):
 * know the connection type and you know whether any two items fit together.
 * Only the demo diagrams are here; the text lives in src/content/<locale>/families.ts.
 */
export const FAMILIES: FamilyDef[] = [
  {
    id: 'ground-joint',
    demo: {
      bench: 336,
      parts: [
        { key: 'ring', apparatus: 'cork-ring', at: [-3, 318], tag: [8, 4] },
        {
          key: 'flask',
          apparatus: 'round-bottom-flask',
          at: [0, 220],
          props: { level: 0.35, tone: 'amber' },
          tag: [6, 20],
        },
        { key: 'claisen', apparatus: 'claisen-adapter', attach: { port: 'bottom', to: 'flask.neck' }, tag: [14, 20] },
        { key: 'stopper', apparatus: 'glass-stopper', attach: { port: 'cone', to: 'claisen.top' }, tag: [-48, -10] },
        { key: 'cond', apparatus: 'allihn-condenser', attach: { port: 'bottom', to: 'claisen.side' }, tag: [8, 0] },
      ],
      notes: [{ at: [-24, 214], align: 'end', arrowTo: [34, 222] }, { at: [-24, 228], align: 'end' }],
    },
  },
  {
    id: 'hose',
    demo: {
      bench: 150,
      parts: [
        { key: 'flask', apparatus: 'filter-flask', at: [0, 40], tag: [-70, 20] },
        { key: 'pump', apparatus: 'vacuum-pump', at: [170, 70], tag: [4, 0] },
      ],
      links: [{ kind: 'hose', from: 'flask.arm', to: 'pump.inlet' }],
      notes: [{ at: [130, 20], arrowTo: [78, 56] }],
    },
  },
  {
    id: 'stopper',
    demo: {
      bench: 190,
      parts: [
        { key: 'flask', apparatus: 'erlenmeyer', at: [0, 82], props: { level: 0.3, tone: 'water' }, tag: [-80, 20] },
        { key: 'stopper', apparatus: 'rubber-stopper', attach: { port: 'plug', to: 'flask.neck' }, tag: [-52, 0] },
        { key: 'tube', apparatus: 'delivery-tube', attach: { port: 'a', to: 'stopper.bore' }, tag: [-60, -20] },
      ],
      notes: [{ at: [186, 126] }],
    },
  },
  {
    id: 'pour',
    demo: {
      bench: 210,
      parts: [
        { key: 'flask', apparatus: 'erlenmeyer', at: [20, 102], props: { level: 0.25, tone: 'water' }, tag: [6, 20] },
        { key: 'funnel', apparatus: 'funnel', attach: { port: 'stem', to: 'flask.neck', gap: -22 }, tag: [8, -20] },
      ],
      notes: [{ at: [130, 96], arrowTo: [74, 106] }],
    },
  },
  {
    id: 'clamp',
    demo: {
      bench: 330,
      parts: [
        { key: 'stand', apparatus: 'retort-stand', at: [0, 0] },
        { key: 'burette', apparatus: 'burette', at: [47, -30], props: { level: 0.8, tone: 'water' }, tag: [10, 40] },
        {
          key: 'flask',
          apparatus: 'erlenmeyer',
          attach: { port: 'base', to: 'stand.plate' },
          props: { level: 0.25, tone: 'pink' },
          tag: [6, 20],
        },
      ],
      links: [{ kind: 'clamp', from: 'stand.rod', to: 'burette.grip' }],
    },
  },
  {
    id: 'support',
    demo: {
      bench: 200,
      parts: [
        { key: 'tripod', apparatus: 'tripod', at: [0, 88] },
        {
          key: 'burner',
          apparatus: 'bunsen-burner',
          attach: { port: 'flame', to: 'tripod.under' },
          props: { on: true },
          tag: [-70, 20],
        },
        { key: 'gauze', apparatus: 'wire-gauze', attach: { port: 'seat', to: 'tripod.top' }, tag: [4, 6] },
        {
          key: 'beaker',
          apparatus: 'beaker',
          attach: { port: 'base', to: 'gauze.top' },
          props: { level: 0.5, tone: 'water' },
          tag: [6, -10],
        },
      ],
    },
  },
  {
    id: 'electrical',
    demo: {
      parts: [
        { key: 'battery', apparatus: 'battery', at: [0, 48], tag: [-62, -52] },
        { key: 'switch', apparatus: 'switch', at: [130, 40], props: { on: true }, tag: [-56, -52] },
        { key: 'bulb', apparatus: 'bulb', at: [250, 10], props: { on: true }, tag: [4, 0] },
      ],
      links: [
        { kind: 'wire', from: 'battery.pos', to: 'switch.a', depth: 12, tone: 'red' },
        { kind: 'wire', from: 'switch.b', to: 'bulb.a', depth: 12, tone: 'red' },
        { kind: 'wire', from: 'bulb.b', to: 'battery.neg', depth: 30 },
      ],
    },
  },
  {
    id: 'optical',
    demo: {
      parts: [
        { key: 'bench', apparatus: 'optical-bench', at: [0, 130], tag: [290, -22] },
        {
          key: 'source',
          apparatus: 'light-source',
          attach: { port: 'rider', to: 'bench.rail', slide: 60 },
          props: { on: true },
          tag: [-70, -34],
        },
        {
          key: 'lens',
          apparatus: 'convex-lens',
          attach: { port: 'rider', to: 'bench.rail', slide: 250 },
          tag: [-14, -36],
        },
        {
          key: 'screen',
          apparatus: 'screen',
          attach: { port: 'rider', to: 'bench.rail', slide: 440 },
          tag: [-8, -36],
        },
      ],
      links: [{ kind: 'string', from: { at: [94, 40] }, to: { at: [476, 40] }, dashed: true }],
      notes: [{ at: [300, 30], align: 'middle' }],
    },
  },
  {
    id: 'hanging',
    demo: {
      bench: 330,
      parts: [
        { key: 'stand', apparatus: 'retort-stand', at: [0, 0] },
        { key: 'balance', apparatus: 'spring-balance', at: [105, 58], tag: [8, 0] },
        { key: 'masses', apparatus: 'slotted-masses', attach: { port: 'hook', to: 'balance.hook' }, tag: [8, 0] },
      ],
      links: [{ kind: 'clamp', from: 'stand.rod', to: { at: [120, 58] } }],
    },
  },
  {
    id: 'microscopy',
    demo: {
      bench: 200,
      parts: [
        { key: 'scope', apparatus: 'microscope', at: [0, 0] },
        {
          key: 'slide',
          apparatus: 'microscope-slide',
          attach: { port: 'slide', to: 'scope.stage' },
          props: { variant: 'edge' },
          tag: [-150, -4],
        },
      ],
    },
  },
];

export const getFamily = (id: FamilyId) => FAMILIES.find((f) => f.id === id);
