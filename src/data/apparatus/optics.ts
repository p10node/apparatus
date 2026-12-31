import { group, p } from './_def.ts';

const rider = [p('rider', 'rider')];

export const optics = group({
  'optical-bench': {
    domains: ['physics'],
    category: 'optics',
    ports: [p('rail', 'rail')],
  },
  'convex-lens': {
    domains: ['physics'],
    category: 'optics',
    ports: rider,
  },
  'concave-lens': {
    domains: ['physics'],
    category: 'optics',
    ports: rider,
  },
  'light-source': {
    domains: ['physics'],
    category: 'optics',
    ports: rider,
  },
  screen: {
    domains: ['physics'],
    category: 'optics',
    ports: rider,
  },
  prism: {
    domains: ['physics'],
    category: 'optics',
    ports: [],
  },
  'plane-mirror': {
    domains: ['physics'],
    category: 'optics',
    ports: [],
  },
  'glass-block': {
    domains: ['physics'],
    category: 'optics',
    ports: [],
  },
  laser: {
    domains: ['physics'],
    category: 'optics',
    ports: [],
  },
  'diffraction-grating': {
    domains: ['physics'],
    category: 'optics',
    ports: rider,
  },
});
