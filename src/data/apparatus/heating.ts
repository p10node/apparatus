import { group, p } from './_def.ts';

export const heating = group({
  'bunsen-burner': {
    domains: ['chemistry', 'biology'],
    category: 'heating',
    ports: [p('flame', 'heat-source'), p('gas', 'hose-barb', { fit: 'fuel' })],
  },
  'alcohol-lamp': {
    domains: ['chemistry', 'biology', 'general'],
    category: 'heating',
    ports: [p('flame', 'heat-source')],
  },
  'hot-plate-stirrer': {
    domains: ['chemistry', 'biology'],
    category: 'heating',
    ports: [p('plate', 'surface', { fit: 'flat' })],
  },
  'heating-mantle': {
    domains: ['chemistry'],
    category: 'heating',
    ports: [p('well', 'surface', { fit: 'round' })],
  },
  'water-bath': {
    domains: ['chemistry', 'biology'],
    category: 'heating',
    ports: [p('bath', 'surface')],
  },
  tripod: {
    domains: ['chemistry', 'general'],
    category: 'heating',
    ports: [p('top', 'surface', { fit: 'flat' }), p('under', 'heat-target')],
  },
  'wire-gauze': {
    domains: ['chemistry'],
    category: 'heating',
    ports: [p('top', 'surface', { fit: 'flat' }), p('seat', 'base', { fit: 'flat' })],
  },
  'clay-triangle': {
    domains: ['chemistry'],
    category: 'heating',
    ports: [p('top', 'surface', { fit: 'flat' }), p('seat', 'base', { fit: 'flat' })],
  },
  'stir-bar': {
    domains: ['chemistry', 'biology'],
    category: 'heating',
    ports: [],
  },
  'boiling-chips': {
    domains: ['chemistry'],
    category: 'heating',
    ports: [],
  },
});
