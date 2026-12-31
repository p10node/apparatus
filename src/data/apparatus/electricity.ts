import { group, p } from './_def.ts';

/** Two unpolarized terminals. Their labels live in src/content/<locale>/names.ts, like every port label. */
const two = () => [p('a', 'terminal'), p('b', 'terminal')];
/** A positive and a negative terminal. */
const polar = () => [p('pos', 'terminal'), p('neg', 'terminal')];

export const electricity = group({
  'power-supply': {
    domains: ['physics', 'chemistry'],
    category: 'electricity',
    ports: polar(),
  },
  battery: {
    domains: ['physics'],
    category: 'electricity',
    ports: polar(),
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
    ports: two(),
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
