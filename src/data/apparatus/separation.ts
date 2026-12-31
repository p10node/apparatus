import { group, p, J14, J24 } from './_def.ts';

const condenserPorts = [
  p('top', 'joint-socket', J24),
  p('bottom', 'joint-cone', J24),
  p('water-in', 'hose-barb', { fit: 'coolant' }),
  p('water-out', 'hose-barb', { fit: 'coolant' }),
  p('grip', 'grip', { fit: 'tube' }),
];

export const separation = group({
  funnel: {
    domains: ['chemistry', 'general'],
    category: 'separation',
    ports: [
      p('mouth', 'mouth'),
      p('stem', 'outlet'),
      p('seat', 'base', { fit: 'ring' }),
    ],
  },
  'filter-paper': {
    domains: ['chemistry', 'biology'],
    category: 'separation',
    ports: [],
  },
  'buchner-funnel': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [p('mouth', 'mouth'), p('stem', 'stem')],
  },
  'separatory-funnel': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [
      p('top', 'mouth'),
      p('tip', 'outlet'),
      p('seat', 'base', { fit: 'ring' }),
    ],
  },
  'dropping-funnel': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [p('top', 'joint-socket', J14), p('bottom', 'joint-cone', J14)],
  },
  'thistle-funnel': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [p('mouth', 'mouth'), p('stem', 'stem')],
  },
  'liebig-condenser': {
    domains: ['chemistry'],
    category: 'separation',
    ports: condenserPorts,
  },
  'allihn-condenser': {
    domains: ['chemistry'],
    category: 'separation',
    ports: condenserPorts,
  },
  'graham-condenser': {
    domains: ['chemistry'],
    category: 'separation',
    ports: condenserPorts,
  },
  'vigreux-column': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [
      p('top', 'joint-socket', J24),
      p('bottom', 'joint-cone', J24),
      p('grip', 'grip', { fit: 'tube' }),
    ],
  },
  'soxhlet-extractor': {
    domains: ['chemistry'],
    category: 'separation',
    ports: [
      p('top', 'joint-socket'),
      p('bottom', 'joint-cone', J24),
      p('grip', 'grip', { fit: 'tube' }),
    ],
  },
  'chromatography-column': {
    domains: ['chemistry', 'biology'],
    category: 'separation',
    ports: [p('top', 'mouth'), p('tip', 'outlet'), p('grip', 'grip', { fit: 'tube' })],
  },
});
