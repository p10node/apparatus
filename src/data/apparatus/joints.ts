import { group, p, J14, J24 } from './_def.ts';

export const joints = group({
  'still-head': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [
      p('bottom', 'joint-cone', J24),
      p('top', 'joint-socket', J14),
      p('side', 'joint-cone', J24),
    ],
  },
  'claisen-adapter': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [
      p('bottom', 'joint-cone', J24),
      p('top', 'joint-socket', J24),
      p('side', 'joint-socket', J24),
    ],
  },
  'receiver-adapter': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [
      p('top', 'joint-socket', J24),
      p('bottom', 'joint-cone', J24),
      p('vent', 'hose-barb', { fit: 'gas' }),
    ],
  },
  'thermometer-adapter': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [p('bottom', 'joint-cone', J14), p('bore', 'bore')],
  },
  'reducing-adapter': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [p('bottom', 'joint-cone', J24), p('top', 'joint-socket', J14)],
  },
  'drying-tube': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [p('bottom', 'joint-cone', J24), p('vent', 'outlet')],
  },
  'glass-stopper': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [p('cone', 'joint-cone', J24)],
  },
  'keck-clip': {
    domains: ['chemistry'],
    category: 'joint',
    ports: [],
  },
  'rubber-stopper': {
    domains: ['chemistry', 'general'],
    category: 'joint',
    ports: [p('plug', 'stopper'), p('bore', 'bore')],
  },
  'rubber-tubing': {
    domains: ['chemistry', 'general'],
    category: 'joint',
    ports: [p('a', 'tubing'), p('b', 'tubing')],
  },
});
