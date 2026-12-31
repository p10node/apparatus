import { group, p } from './_def.ts';

export const support = group({
  'retort-stand': {
    domains: ['general', 'chemistry', 'physics'],
    category: 'support',
    ports: [p('rod', 'rod'), p('plate', 'surface', { fit: 'flat' })],
  },
  clamp: {
    domains: ['general', 'chemistry', 'physics'],
    category: 'support',
    ports: [p('boss', 'boss'), p('jaw', 'jaw')],
  },
  'ring-clamp': {
    domains: ['chemistry', 'general'],
    category: 'support',
    ports: [p('boss', 'boss'), p('ring', 'surface')],
  },
  'burette-clamp': {
    domains: ['chemistry'],
    category: 'support',
    ports: [p('boss', 'boss'), p('jaw', 'jaw', { fit: 'tube' })],
  },
  'lab-jack': {
    domains: ['chemistry', 'general'],
    category: 'support',
    ports: [p('top', 'surface', { fit: 'flat' })],
  },
  'test-tube-rack': {
    domains: ['chemistry', 'biology'],
    category: 'support',
    ports: [p('slots', 'surface', { fit: 'test-tube' })],
  },
  'test-tube-holder': {
    domains: ['chemistry'],
    category: 'support',
    ports: [p('jaw', 'jaw', { fit: 'test-tube' })],
  },
  'crucible-tongs': {
    domains: ['chemistry'],
    category: 'support',
    ports: [p('jaw', 'jaw', { fit: 'crucible' })],
  },
  'cork-ring': {
    domains: ['chemistry'],
    category: 'support',
    ports: [p('top', 'surface', { fit: 'round' })],
  },
});
