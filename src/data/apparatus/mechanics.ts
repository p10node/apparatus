import { group, p } from './_def.ts';

export const mechanics = group({
  'pendulum-bob': {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('eye', 'eye')],
  },
  spring: {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('top', 'eye'), p('bottom', 'hook')],
  },
  'slotted-masses': {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('hook', 'eye')],
  },
  pulley: {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('mount', 'eye')],
  },
  'inclined-plane': {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('track', 'surface', { fit: 'track' })],
  },
  'dynamics-cart': {
    domains: ['physics'],
    category: 'mechanics',
    ports: [p('wheels', 'base', { fit: 'track' })],
  },
  photogate: {
    domains: ['physics'],
    category: 'mechanics',
    ports: [],
  },
  lever: {
    domains: ['physics'],
    category: 'mechanics',
    ports: [],
  },
});
