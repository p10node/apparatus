import { group, p } from './_def.ts';

export const volumetric = group({
  'graduated-cylinder': {
    domains: ['chemistry', 'general'],
    category: 'volumetric',
    ports: [p('mouth', 'mouth'), p('spout', 'outlet'), p('base', 'base', { fit: 'flat' })],
  },
  burette: {
    domains: ['chemistry'],
    category: 'volumetric',
    ports: [
      p('top', 'mouth'),
      p('tip', 'outlet'),
      p('grip', 'grip', { fit: 'tube' }),
    ],
  },
  'volumetric-pipette': {
    domains: ['chemistry'],
    category: 'volumetric',
    ports: [p('top', 'tube-end', { fit: 'pipette' }), p('tip', 'outlet')],
  },
  'graduated-pipette': {
    domains: ['chemistry', 'biology'],
    category: 'volumetric',
    ports: [p('top', 'tube-end', { fit: 'pipette' }), p('tip', 'outlet')],
  },
  dropper: {
    domains: ['chemistry', 'biology', 'general'],
    category: 'volumetric',
    ports: [p('tip', 'outlet')],
  },
  micropipette: {
    domains: ['biology', 'chemistry'],
    category: 'volumetric',
    ports: [p('tip', 'outlet')],
  },
  'pipette-filler': {
    domains: ['chemistry', 'biology'],
    category: 'volumetric',
    ports: [p('socket', 'tubing', { fit: 'pipette' })],
  },
  'gas-syringe': {
    domains: ['chemistry', 'physics'],
    category: 'volumetric',
    ports: [p('nozzle', 'tube-end', { fit: 'gas' }), p('grip', 'grip', { fit: 'tube' })],
  },
  'volumetric-flask': {
    domains: ['chemistry'],
    category: 'volumetric',
    ports: [p('neck', 'neck'), p('base', 'base', { fit: 'flat' })],
  },
});
