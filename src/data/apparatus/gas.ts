import { group, p } from './_def.ts';

export const gas = group({
  'gas-washing-bottle': {
    domains: ['chemistry'],
    category: 'gas',
    ports: [
      p('inlet', 'tube-end', { fit: 'gas' }),
      p('outlet', 'tube-end', { fit: 'gas' }),
      p('base', 'base', { fit: 'flat' }),
    ],
  },
  'u-tube': {
    domains: ['chemistry', 'physics'],
    category: 'gas',
    ports: [p('left', 'neck'), p('right', 'neck')],
  },
  'delivery-tube': {
    domains: ['chemistry'],
    category: 'gas',
    ports: [p('a', 'tube-end', { fit: 'gas' }), p('b', 'tube-end', { fit: 'gas' })],
  },
  'kipps-apparatus': {
    domains: ['chemistry'],
    category: 'gas',
    ports: [p('tap', 'tube-end', { fit: 'gas' }), p('top', 'mouth')],
  },
  'hofmann-voltameter': {
    domains: ['chemistry', 'physics'],
    category: 'gas',
    ports: [
      p('anode', 'terminal'),
      p('cathode', 'terminal'),
      p('reservoir', 'mouth'),
    ],
  },
  'vacuum-pump': {
    domains: ['chemistry', 'physics'],
    category: 'equipment',
    ports: [p('inlet', 'hose-barb', { fit: 'gas' })],
  },
});
