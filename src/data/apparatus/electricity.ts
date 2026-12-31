import { group, p } from './_def.ts';

const two = (a = 'Cọc A', b = 'Cọc B') => [p('a', 'terminal', a), p('b', 'terminal', b)];
const polar = (pos = 'Chốt dương (+)', neg = 'Chốt âm (−)') => [p('pos', 'terminal', pos), p('neg', 'terminal', neg)];

export const electricity = group({
  'power-supply': {
    domains: ['physics', 'chemistry'],
    category: 'electricity',
    ports: polar('Cực dương (+)', 'Cực âm (−)'),
  },
  battery: {
    domains: ['physics'],
    category: 'electricity',
    ports: polar('Cực dương (+)', 'Cực âm (−)'),
  },
  ammeter: {
    domains: ['physics'],
    category: 'electricity',
    ports: polar(),
  },
  voltmeter: {
    domains: ['physics'],
    category: 'electricity',
    ports: polar(),
  },
  galvanometer: {
    domains: ['physics'],
    category: 'electricity',
    ports: two(),
  },
  multimeter: {
    domains: ['physics'],
    category: 'electricity',
    ports: [p('com', 'terminal'), p('v', 'terminal')],
  },
  resistor: {
    domains: ['physics'],
    category: 'electricity',
    ports: two(),
  },
  rheostat: {
    domains: ['physics'],
    category: 'electricity',
    ports: [p('a', 'terminal'), p('b', 'terminal'), p('slider', 'terminal')],
  },
  switch: {
    domains: ['physics'],
    category: 'electricity',
    ports: two(),
  },
  bulb: {
    domains: ['physics'],
    category: 'electricity',
    ports: two(),
  },
  capacitor: {
    domains: ['physics'],
    category: 'electricity',
    ports: two(),
  },
  coil: {
    domains: ['physics'],
    category: 'electricity',
    ports: two('Đầu dây A', 'Đầu dây B'),
  },
  'bar-magnet': {
    domains: ['physics'],
    category: 'electricity',
    ports: [],
  },
  compass: {
    domains: ['physics'],
    category: 'electricity',
    ports: [],
  },
  'connecting-wire': {
    domains: ['physics'],
    category: 'electricity',
    ports: [p('a', 'lead'), p('b', 'lead')],
  },
  oscilloscope: {
    domains: ['physics'],
    category: 'electricity',
    ports: [p('ch1', 'terminal'), p('gnd', 'terminal')],
  },
  electroscope: {
    domains: ['physics'],
    category: 'electricity',
    ports: [],
  },
  electrodes: {
    domains: ['chemistry', 'physics'],
    category: 'electricity',
    ports: [p('terminal', 'terminal'), p('tip', 'probe')],
  },
});
