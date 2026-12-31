import { group, p, J14, J24 } from './_def.ts';

export const glassware = group({
  beaker: {
    domains: ['chemistry', 'general'],
    category: 'container',
    ports: [p('mouth', 'mouth'), p('spout', 'outlet'), p('base', 'base', { fit: 'flat' })],
  },
  erlenmeyer: {
    domains: ['chemistry', 'biology'],
    category: 'container',
    ports: [p('neck', 'neck'), p('base', 'base', { fit: 'flat' }), p('grip', 'grip', { fit: 'neck' })],
  },
  'round-bottom-flask': {
    domains: ['chemistry'],
    category: 'container',
    ports: [
      p('neck', 'joint-socket', J24),
      p('base', 'base', { fit: 'round' }),
      p('grip', 'grip', { fit: 'neck' }),
    ],
  },
  'flat-bottom-flask': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('neck', 'neck'), p('base', 'base', { fit: 'flat' }), p('grip', 'grip', { fit: 'neck' })],
  },
  'three-neck-flask': {
    domains: ['chemistry'],
    category: 'container',
    ports: [
      p('center', 'joint-socket', J24),
      p('left', 'joint-socket', J14),
      p('right', 'joint-socket', J14),
      p('base', 'base', { fit: 'round' }),
      p('grip', 'grip', { fit: 'neck' }),
    ],
  },
  'test-tube': {
    domains: ['chemistry', 'biology'],
    category: 'container',
    ports: [p('mouth', 'neck'), p('base', 'base', { fit: 'test-tube' }), p('grip', 'grip', { fit: 'test-tube' })],
  },
  'side-arm-test-tube': {
    domains: ['chemistry'],
    category: 'container',
    ports: [
      p('mouth', 'neck'),
      p('arm', 'tube-end', { fit: 'gas' }),
      p('base', 'base', { fit: 'test-tube' }),
      p('grip', 'grip', { fit: 'test-tube' }),
    ],
  },
  'distilling-flask': {
    domains: ['chemistry'],
    category: 'container',
    ports: [
      p('neck', 'neck'),
      p('arm', 'tube-end', { fit: 'gas' }),
      p('base', 'base', { fit: 'round' }),
      p('grip', 'grip', { fit: 'neck' }),
    ],
  },
  'filter-flask': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('neck', 'neck'), p('arm', 'hose-barb', { fit: 'gas' }), p('base', 'base', { fit: 'flat' })],
  },
  'reagent-bottle': {
    domains: ['chemistry', 'general'],
    category: 'container',
    ports: [p('neck', 'neck'), p('base', 'base', { fit: 'flat' })],
  },
  'wash-bottle': {
    domains: ['chemistry', 'general'],
    category: 'container',
    ports: [p('nozzle', 'outlet')],
  },
  'watch-glass': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('top', 'mouth'), p('base', 'base', { fit: 'flat' })],
  },
  'evaporating-dish': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('mouth', 'mouth'), p('base', 'base', { fit: 'flat' })],
  },
  crucible: {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('mouth', 'mouth'), p('base', 'base', { fit: 'flat' })],
  },
  'petri-dish': {
    domains: ['biology', 'chemistry'],
    category: 'container',
    ports: [p('mouth', 'mouth')],
  },
  'gas-jar': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('mouth', 'neck'), p('base', 'base', { fit: 'flat' })],
  },
  'water-trough': {
    domains: ['chemistry'],
    category: 'container',
    ports: [p('mouth', 'mouth'), p('base', 'base', { fit: 'flat' })],
  },
  desiccator: {
    domains: ['chemistry'],
    category: 'container',
    ports: [],
  },
});
