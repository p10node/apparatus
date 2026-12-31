import { group, p } from './_def.ts';

export const thermal = group({
  calorimeter: {
    domains: ['physics', 'chemistry'],
    category: 'thermal',
    ports: [p('mouth', 'mouth')],
  },
  'tuning-fork': {
    domains: ['physics'],
    category: 'thermal',
    ports: [],
  },
});

export const biology = group({
  microscope: {
    domains: ['biology'],
    category: 'biology',
    ports: [p('stage', 'stage')],
  },
  'microscope-slide': {
    domains: ['biology'],
    category: 'biology',
    ports: [p('slide', 'slide')],
  },
  magnifier: {
    domains: ['biology', 'general', 'physics'],
    category: 'biology',
    ports: [],
  },
  'inoculating-loop': {
    domains: ['biology'],
    category: 'biology',
    ports: [],
  },
  'dissecting-kit': {
    domains: ['biology'],
    category: 'biology',
    ports: [],
  },
});

export const equipment = group({
  'rotary-evaporator': {
    domains: ['chemistry'],
    category: 'equipment',
    ports: [],
  },
  centrifuge: {
    domains: ['biology', 'chemistry'],
    category: 'equipment',
    ports: [],
  },
});

export const safety = group({
  'safety-goggles': {
    domains: ['general'],
    category: 'safety',
    ports: [],
  },
  'lab-coat': {
    domains: ['general'],
    category: 'safety',
    ports: [],
  },
  'lab-gloves': {
    domains: ['general'],
    category: 'safety',
    ports: [],
  },
  'fume-hood': {
    domains: ['chemistry', 'general'],
    category: 'safety',
    ports: [],
  },
  'fire-extinguisher': {
    domains: ['general'],
    category: 'safety',
    ports: [],
  },
  'eyewash-station': {
    domains: ['general'],
    category: 'safety',
    ports: [],
  },
});
