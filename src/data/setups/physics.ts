import type { SetupDef } from '../types.ts';

/**
 * Physics, biology and measurement setups: structure only. The text (name, principle, steps, part roles, notes) lives in
 * src/content/<locale>/setups.ts; notes are matched by their order in `notes`. The bench top, when there is one, is at y = 400.
 */
export const physicsSetups: SetupDef[] = [
  {
    id: 'ohms-law',
    domains: ['physics'],
    level: 2,
    diagram: {
      parts: [
        { key: 'r', apparatus: 'resistor', at: [40, 90], tag: [-64, -52] },
        { key: 'a', apparatus: 'ammeter', at: [190, 60], tag: [-48, -56] },
        { key: 'k', apparatus: 'switch', at: [330, 70], tag: [-56, -50] },
        { key: 'v', apparatus: 'voltmeter', at: [48, 190], tag: [-51, -42] },
        { key: 's', apparatus: 'power-supply', at: [80, 318], tag: [-146, 10] },
        { key: 'rh', apparatus: 'rheostat', at: [250, 326], tag: [-80, -66] },
      ],
      links: [
        { kind: 'wire', from: 'a.neg', to: 'r.b', depth: 14, dots: [[146, 144]] },
        { kind: 'wire', from: 'k.a', to: 'a.pos', depth: 14 },
        { kind: 'wire', from: 'k.b', to: 'rh.slider', via: [[410, 144], [440, 144], [440, 310], [393, 310]] },
        { kind: 'wire', from: 'rh.a', to: 's.pos', depth: 12, tone: 'red' },
        {
          kind: 'wire',
          from: 'r.a',
          to: 's.neg',
          via: [[56, 144], [20, 144], [20, 414], [116, 414]],
          dots: [[36, 144]],
        },
        { kind: 'wire', from: 'r.a', to: 'v.neg', via: [[56, 144], [36, 144], [36, 282], [68, 282]], tone: 'blue' },
        {
          kind: 'wire',
          from: 'r.b',
          to: 'v.pos',
          via: [[124, 144], [146, 144], [146, 282], [112, 282]],
          tone: 'blue',
        },
        { kind: 'ray', from: { at: [452, 290] }, to: { at: [452, 180] } },
      ],
      notes: [{ at: [460, 240] }],
    },
    related: ['electromagnetic-induction', 'electrolysis'],
  },
  {
    id: 'electrolysis',
    domains: ['chemistry', 'physics'],
    level: 2,
    diagram: {
      parts: [
        { key: 'cell', apparatus: 'hofmann-voltameter', at: [40, 120] },
        { key: 'supply', apparatus: 'power-supply', at: [200, 318] },
      ],
      links: [
        { kind: 'wire', from: 'cell.cathode', to: 'supply.neg', depth: 10 },
        { kind: 'wire', from: 'cell.anode', to: 'supply.pos', depth: 22, tone: 'red' },
      ],
      notes: [
        { at: [22, 216], align: 'end' },
        { at: [22, 230], align: 'end' },
        { at: [180, 250] },
        { at: [180, 264] },
        { at: [140, 118], arrowTo: [118, 126] },
      ],
    },
    related: ['ohms-law', 'gas-over-water'],
  },
  {
    id: 'electromagnetic-induction',
    domains: ['physics'],
    level: 1,
    diagram: {
      parts: [
        { key: 'magnet', apparatus: 'bar-magnet', at: [0, 216], tag: [-74, 36] },
        { key: 'coil', apparatus: 'coil', at: [150, 200], tag: [-60, -52] },
        { key: 'meter', apparatus: 'galvanometer', at: [330, 184] },
      ],
      links: [
        { kind: 'wire', from: 'coil.b', to: 'meter.a', depth: 14 },
        { kind: 'wire', from: 'coil.a', to: 'meter.b', depth: 28 },
      ],
      notes: [{ at: [64, 196], align: 'middle' }],
    },
    related: ['ohms-law'],
  },
  {
    id: 'simple-pendulum',
    domains: ['physics'],
    level: 1,
    diagram: {
      bench: 400,
      parts: [
        { key: 'stand', apparatus: 'retort-stand', at: [60, 70] },
        { key: 'ruler', apparatus: 'ruler', at: [34, 193], rot: 90, tag: [-26, -119] },
        { key: 'bob', apparatus: 'pendulum-bob', at: [222.8, 295], rot: -12 },
        { key: 'watch', apparatus: 'stopwatch', at: [300, 314] },
      ],
      links: [
        { kind: 'clamp', from: 'stand.rod', to: { at: [190, 96] } },
        { kind: 'string', from: { at: [190, 96], port: 'stand.rod' }, to: 'bob.eye' },
        { kind: 'string', from: { at: [190, 96] }, to: { at: [190, 336] }, dashed: true },
      ],
      notes: [{ at: [204, 170] }, { at: [252, 230], arrowTo: [226, 250] }, { at: [190, 352], align: 'middle' }],
    },
    related: ['hookes-law', 'inclined-plane'],
  },
  {
    id: 'hookes-law',
    domains: ['physics'],
    level: 1,
    diagram: {
      bench: 400,
      parts: [
        { key: 'stand', apparatus: 'retort-stand', at: [60, 70] },
        { key: 'ruler', apparatus: 'ruler', at: [124, 203], rot: 90, tag: [28, -35] },
        { key: 'spring', apparatus: 'spring', at: [176, 98], tag: [-44, -30] },
        { key: 'masses', apparatus: 'slotted-masses', attach: { port: 'hook', to: 'spring.bottom' }, tag: [-70, 0] },
      ],
      links: [{ kind: 'clamp', from: 'stand.rod', to: { at: [190, 98] } }],
      notes: [{ at: [270, 206], arrowTo: [250, 206] }],
    },
    related: ['simple-pendulum'],
  },
  {
    id: 'inclined-plane',
    domains: ['physics'],
    level: 2,
    diagram: {
      bench: 400,
      parts: [
        { key: 'gate', apparatus: 'photogate', at: [126.6, 290], tag: [-74, -84] },
        { key: 'plane', apparatus: 'inclined-plane', at: [40, 270], tag: [135, -43] },
        {
          key: 'cart',
          apparatus: 'dynamics-cart',
          attach: { port: 'wheels', to: 'plane.track', slide: 78 },
          tag: [-30, -24],
        },
      ],
      notes: [{ at: [318, 262], arrowTo: [282, 286] }, { at: [92, 372] }],
    },
    related: ['simple-pendulum', 'hookes-law'],
  },
  {
    id: 'lens-focal-length',
    domains: ['physics'],
    level: 2,
    diagram: {
      parts: [
        { key: 'bench', apparatus: 'optical-bench', at: [40, 330], tag: [290, -22] },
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
          attach: { port: 'rider', to: 'bench.rail', slide: 230 },
          tag: [-14, -36],
        },
        {
          key: 'screen',
          apparatus: 'screen',
          attach: { port: 'rider', to: 'bench.rail', slide: 440 },
          tag: [-8, -36],
        },
      ],
      links: [
        { kind: 'string', from: { at: [96, 240] }, to: { at: [516, 240] }, dashed: true },
        { kind: 'ray', from: { at: [134, 226] }, to: { at: [480, 261.6] }, via: [[270, 226]] },
        { kind: 'ray', from: { at: [134, 226] }, to: { at: [480, 261.6] } },
      ],
      notes: [
        { at: [202, 318], align: 'middle' },
        { at: [375, 318], align: 'middle' },
        { at: [362, 235], align: 'middle' },
        { at: [496, 290] },
      ],
    },
  },
  {
    id: 'calorimetry',
    domains: ['physics', 'chemistry'],
    level: 2,
    diagram: {
      bench: 400,
      parts: [
        { key: 'balance', apparatus: 'balance', at: [20, 330] },
        { key: 'plate', apparatus: 'hot-plate-stirrer', at: [170, 336], props: { on: true } },
        {
          key: 'beaker',
          apparatus: 'beaker',
          attach: { port: 'base', to: 'plate.plate' },
          props: { level: 0.62, tone: 'water' },
          tag: [8, -30],
        },
        { key: 'cal', apparatus: 'calorimeter', at: [372, 288] },
        {
          key: 'thermo',
          apparatus: 'thermometer',
          attach: { port: 'bulb', to: 'cal.mouth', gap: -62 },
          tag: [0, -10],
        },
      ],
      notes: [
        { at: [80, 420], align: 'middle' },
        { at: [235, 420], align: 'middle' },
        { at: [422, 420], align: 'middle' },
      ],
    },
    related: ['density-measurement'],
  },
  {
    id: 'density-measurement',
    domains: ['physics', 'general'],
    level: 1,
    diagram: {
      bench: 400,
      parts: [
        { key: 'balance', apparatus: 'balance', at: [30, 330] },
        { key: 'dish', apparatus: 'watch-glass', attach: { port: 'base', to: 'balance.pan' }, tag: [-6, -22] },
        {
          key: 'c1',
          apparatus: 'graduated-cylinder',
          at: [210, 272],
          props: { level: 0.45, tone: 'water' },
          tag: [-70, 0],
        },
        {
          key: 'c2',
          apparatus: 'graduated-cylinder',
          at: [300, 272],
          props: { level: 0.63, tone: 'water' },
          silent: true,
        },
      ],
      notes: [
        { at: [90, 420], align: 'middle' },
        { at: [235, 420], align: 'middle' },
        { at: [325, 420], align: 'middle' },
        { at: [372, 330] },
        { at: [372, 348] },
      ],
    },
    related: ['calorimetry'],
  },
  {
    id: 'microscope-observation',
    domains: ['biology'],
    level: 1,
    diagram: {
      bench: 400,
      parts: [
        { key: 'scope', apparatus: 'microscope', at: [40, 200] },
        {
          key: 'slide',
          apparatus: 'microscope-slide',
          attach: { port: 'slide', to: 'scope.stage' },
          props: { variant: 'edge' },
          tag: [-150, -4],
        },
        { key: 'prep', apparatus: 'microscope-slide', at: [218, 358], tag: [-70, -40] },
        { key: 'dropper', apparatus: 'dropper', at: [400, 262], rot: 90, tag: [-20, -30] },
        { key: 'forceps', apparatus: 'forceps', at: [395, 318], rot: 90, tag: [-8, -50] },
      ],
      notes: [{ at: [28, 306], align: 'end', arrowTo: [82, 338] }, { at: [212, 258], arrowTo: [168, 338] }],
    },
  },
];
