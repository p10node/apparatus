import { group, p } from './_def.ts';

export const measurement = group({
  thermometer: {
    domains: ['general', 'chemistry', 'physics'],
    category: 'measurement',
    ports: [p('bulb', 'probe'), p('stem', 'stem')],
  },
  balance: {
    domains: ['general', 'chemistry', 'physics'],
    category: 'measurement',
    ports: [p('pan', 'surface', { fit: 'flat' })],
  },
  'ph-meter': {
    domains: ['chemistry', 'biology'],
    category: 'measurement',
    ports: [p('electrode', 'probe')],
  },
  'indicator-paper': {
    domains: ['chemistry', 'biology'],
    category: 'measurement',
    ports: [],
  },
  stopwatch: {
    domains: ['general', 'physics'],
    category: 'measurement',
    ports: [],
  },
  ruler: {
    domains: ['general', 'physics'],
    category: 'measurement',
    ports: [],
  },
  'vernier-caliper': {
    domains: ['physics', 'general'],
    category: 'measurement',
    ports: [],
  },
  micrometer: {
    domains: ['physics', 'general'],
    category: 'measurement',
    ports: [],
  },
  'spring-balance': {
    domains: ['physics'],
    category: 'measurement',
    ports: [p('ring', 'eye'), p('hook', 'hook')],
  },
  manometer: {
    domains: ['physics', 'chemistry'],
    category: 'measurement',
    ports: [p('inlet', 'tube-end', { fit: 'gas' })],
  },
  hydrometer: {
    domains: ['chemistry', 'physics'],
    category: 'measurement',
    ports: [p('body', 'probe')],
  },
});
