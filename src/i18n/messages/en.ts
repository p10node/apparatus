/**
 * The English interface text. This is the reference: the `Messages` type is derived from it, so a translation with a missing key
 * or a wrong function signature does not compile.
 *
 * Strings may contain *emphasis* (see components/Rich.tsx). Counts go through functions, so that each language handles its own plurals.
 */
import type { Category, Domain, Fit, PortKind } from '../../data/types.ts';

const n_ = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const en = {
  meta: {
    title: 'Apparatus — an atlas of scientific apparatus',
    description: 'Scientific apparatus, connection patterns and example setups for chemistry, physics and biology.',
    /** The description of the home page, with the counts. At most 160 characters, like every description. */
    home: (a: number, _f: number, s: number) =>
      `An atlas of ${a} items of laboratory apparatus for chemistry, physics and biology: what each is for, how to use it, what it connects to. ${s} example setups.`,
    page: (title: string) => `${title} · Apparatus`,
    /**
     * Titles of the page of one item, one setup and one connection type, from the most to the least descriptive: the first that
     * fits in the width of a search result, with the site name, is used (src/i18n/meta.ts). The name alone says too little in a
     * list of results, and an item and a connection type may share a name (the optical bench).
     */
    item: (name: string) => [`${name}: uses and how to use it`, name],
    setup: (name: string) => [`${name}: apparatus, diagram and procedure`, `${name}: setup and procedure`, name],
    family: (name: string) => [`${name} (connection type)`],
    /** Titles of the list pages and of the safety page, in the same way. Their short name stays the heading on the page. */
    catalog: (n: number) => [`Apparatus catalog: ${n} items of laboratory apparatus`, 'Apparatus catalog'],
    connections: ['Connections: how laboratory apparatus fits together', 'Connections'],
    setups: (n: number) => [`Example setups: ${n} experiments with diagrams`, 'Example setups'],
    safety: ['Laboratory safety: rules and incident response', 'Laboratory safety'],
    /** Added to a description that is short enough to take it: what the page holds besides the summary. */
    itemMore: 'Uses, how to use it, cautions and what it connects to.',
    setupMore: 'Diagram, apparatus list, assembly order, procedure and common mistakes.',
    /** The text of the link to the home page in a breadcrumb trail. */
    homeCrumb: 'Home',
  },

  layout: {
    skip: 'Skip to main content',
    navLabel: 'Main navigation',
    nav: { apparatus: 'Apparatus', connections: 'Connections', setups: 'Setups', safety: 'Safety' },
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
    language: 'Language',
    footer: (a: number, f: number, s: number) =>
      `an atlas of scientific apparatus: ${n_(a, 'item', 'items')} of apparatus, ${n_(f, 'connection type', 'connection types')}, ${n_(s, 'example setup', 'example setups')}.`,
    footNote:
      "Reference material for learning and preparing experiments. It does not replace your laboratory's safety rules, safety data sheets (SDS) or supervision by qualified staff.",
    /** `{email}` is where the contact address goes (a mailto link); each language may put it anywhere in the sentence. */
    contact: 'Found a mistake, or have a suggestion? Write to {email}.',
    /** `{repo}` is where the link to the source repository goes. */
    source: 'Open source: the code, the drawings and all the text are at {repo}. Code: MIT licence. Text: CC BY 4.0.',
    /** `{file}` is where the link to llms.txt goes: the atlas as plain Markdown, for language models (https://llmstxt.org). */
    llms: 'For language models: {file}.',
  },

  search: {
    types: { apparatus: 'Apparatus', setup: 'Setup', family: 'Connection' },
    placeholder: 'Search',
    placeholderLarge: 'Search apparatus, setups, connections… e.g. burette, condenser',
    label: 'Search apparatus, setups and connections',
    empty: (q: string) => `Nothing found for “${q}”.`,
  },

  levels: { 1: 'Basic', 2: 'Intermediate', 3: 'Advanced' } as Record<1 | 2 | 3, string>,
  levelTitle: (level: string) => `Level: ${level}`,

  domains: {
    chemistry: { name: 'Chemistry', blurb: 'Glassware, distillation, filtration, titration, gas preparation.' },
    physics: { name: 'Physics', blurb: 'Electricity, mechanics, optics, heat.' },
    biology: { name: 'Biology', blurb: 'Microscopy, culture, dissection.' },
    general: { name: 'General', blurb: 'Measurement, supports, safety.' },
  } as Record<Domain, { name: string; blurb: string }>,

  categories: {
    container: 'Vessels & reaction flasks',
    volumetric: 'Volumetric glassware',
    separation: 'Filtration, extraction & distillation',
    joint: 'Joints & adapters',
    gas: 'Gas preparation & handling',
    heating: 'Heating',
    support: 'Supports & clamps',
    tool: 'Hand tools',
    measurement: 'Measurement',
    electricity: 'Electricity & magnetism',
    mechanics: 'Mechanics',
    optics: 'Optics',
    thermal: 'Heat & sound',
    biology: 'Biology & microscopy',
    equipment: 'Equipment',
    safety: 'Safety',
  } as Record<Category, string>,

  portKinds: {
    'joint-cone': { name: 'Ground-glass cone', hint: 'Tapered ground male end; fits a socket of the same size.' },
    'joint-socket': { name: 'Ground-glass socket', hint: 'Ground female socket; takes a cone of the same size.' },
    'hose-barb': { name: 'Hose barb', hint: 'Ridged olive end for pushing tubing onto.' },
    'tube-end': { name: 'Plain tube end', hint: 'End of a glass tube: takes tubing or passes through a stopper bore.' },
    tubing: { name: 'Tubing', hint: 'End of a rubber or silicone tube.' },
    neck: { name: 'Plain neck', hint: 'Takes a rubber stopper; also the opening for pouring in.' },
    stopper: { name: 'Stopper', hint: 'Rubber or cork stopper that closes a plain neck.' },
    bore: { name: 'Stopper bore', hint: 'Hole through a stopper for a glass tube, thermometer or funnel stem.' },
    stem: { name: 'Stem', hint: 'Cylindrical shaft that passes through a stopper bore.' },
    mouth: { name: 'Open mouth', hint: 'Receives poured liquid or a dipped probe.' },
    outlet: { name: 'Outlet', hint: 'Pouring spout, dropper tip or funnel stem.' },
    probe: { name: 'Probe', hint: 'The part dipped into a liquid to measure it.' },
    rod: { name: 'Stand rod', hint: 'Round steel rod that boss heads fix onto.' },
    boss: { name: 'Boss head', hint: 'Fixes to the stand rod with a screw.' },
    jaw: { name: 'Clamp jaws', hint: 'Close around the neck or body of an item.' },
    grip: { name: 'Grip zone', hint: 'Load-bearing part that may be clamped.' },
    base: { name: 'Base', hint: 'The part that rests on a support.' },
    surface: { name: 'Support surface', hint: 'Carries the base of another item.' },
    'heat-source': { name: 'Heat source', hint: 'A flame or hot surface.' },
    'heat-target': { name: 'Heating point', hint: 'Where the heat source goes underneath.' },
    terminal: { name: 'Terminal', hint: '4 mm socket or binding post.' },
    lead: { name: 'Lead end', hint: '4 mm banana plug or crocodile clip.' },
    rail: { name: 'Optical rail', hint: 'Graduated bar that riders run along.' },
    rider: { name: 'Rider', hint: 'Carrier that clips onto the rail.' },
    hook: { name: 'Hook', hint: 'Hooks into an eye or loop.' },
    eye: { name: 'Eye', hint: 'Loop that takes a hook or string.' },
    stage: { name: 'Stage', hint: 'Holds the specimen slide.' },
    slide: { name: 'Slide', hint: 'Glass slide placed on the stage.' },
  } as Record<PortKind, { name: string; hint: string }>,

  fits: {
    coolant: 'cooling water',
    gas: 'gas and vacuum line',
    fuel: 'fuel gas',
    pipette: 'pipette tip',
    neck: 'flask neck',
    tube: 'tube body',
    'test-tube': 'test tube',
    crucible: 'crucible',
    flat: 'flat base',
    round: 'round bottom',
    ring: 'rests on a ring',
    track: 'runway',
  } as Record<Fit, string>,

  home: {
    eyebrow: 'Atlas of scientific apparatus',
    title: 'Know every piece of apparatus, and how the pieces connect.',
    lede:
      'Look up apparatus for chemistry, physics and biology: what each item is for, how to use it properly, what can replace it and what to watch out for. More importantly: which items fit together, through which kind of connection, to build a complete experimental setup.',
    stats: {
      apparatus: (n: number): string => (n === 1 ? 'item of apparatus' : 'items of apparatus'),
      families: (n: number): string => (n === 1 ? 'connection type' : 'connection types'),
      setups: (n: number): string => (n === 1 ? 'example setup' : 'example setups'),
    },
    heroCaption: (name: string) => `${name}: the diagram is assembled automatically from the declared connections between ports.`,
    tiersTitle: 'The three layers of the atlas',
    tier1: {
      title: 'Apparatus',
      body: 'Each item has a drawing, uses, how to use it, variants, substitutes, cautions and a list of *connection ports*: ground joints, hose barbs, terminals, hooks…',
      more: 'Browse the catalog →',
    },
    tier2: {
      title: 'Connections',
      body: (n: number) =>
        `${n} connection types define which kinds of port fit which: ground-glass joints, tubing, stoppers, pouring, clamps, support and heating, circuits, the optical bench, hanging, slides.`,
      more: 'See the fitting rules →',
    },
    tier3: {
      title: 'Setups',
      body: 'Example experiments assembled from apparatus through their ports: diagram, principle, assembly order, procedure, variants and common mistakes.',
      more: 'See the example setups →',
    },
    byDomain: 'By field',
    domainCount: (n: number) => n_(n, 'item', 'items'),
    featuredSetups: 'Featured setups',
    allSetups: (n: number) => `All ${n} setups →`,
    featuredApparatus: 'Common apparatus',
    allApparatus: (n: number) => `All ${n} items →`,
    safety: {
      strong: 'Before you assemble anything: safety.',
      body: 'Protective equipment, rules for each kind of hazard, and what to do when something goes wrong.',
      more: 'Go to the safety page →',
    },
  },

  catalog: {
    eyebrow: 'Layer 1',
    title: 'Apparatus catalog',
    lede: (n: number, groups: number) =>
      `${n} items of apparatus in ${groups} groups. Pick one to see its uses, how to use it, cautions and everything that connects to it.`,
    filters: 'Filters',
    filterByName: 'Filter by name',
    filterPlaceholder: 'e.g. pipette, clamp, ammeter',
    domain: 'Field',
    all: 'All',
    group: 'Group',
    allGroups: 'All groups',
    count: (n: number) => n_(n, 'item', 'items'),
    matching: (q: string) => ` matching “${q}”`,
    empty: 'No apparatus matches these filters.',
    clear: 'Clear filters',
  },

  apparatus: {
    crumbs: 'Breadcrumb',
    figCaption: 'The numbered dots are connection ports; see the list below.',
    alsoCalled: 'Also called:',
    noContent: 'There is no description for this item yet.',
    uses: 'What it is used for',
    howTo: 'How to use it properly',
    variants: 'Types and variants',
    alternatives: 'Alternatives and substitutes',
    cautions: 'Cautions',
    tips: 'Tips',
    portsTitle: 'Ports, and what fits them',
    portsNote: {
      before: 'This list is derived from the port types and the fitting table on the ',
      link: 'Connections',
      after: ' page, not entered by hand: add a new item with a suitable port and it appears here automatically.',
    },
    matesWith: (kinds: string, size?: string) => `Fits ports of type: ${kinds}${size ? ` (same size, ${size})` : ''}.`,
    noPartners: 'Nothing in the atlas fits this port yet.',
    via: (name: string) => `via ${name}`,
    showLess: 'Show less',
    showMore: (n: number) => `Show ${n} more`,
    pairsWith: 'Often used with',
    inSetups: (n: number) => `Used in ${n_(n, 'setup', 'setups')}`,
    prevNext: 'Apparatus in the same group',
    prev: '← Previous',
    next: 'Next →',
  },

  connections: {
    eyebrow: 'Layer 2',
    title: 'Connections',
    lede: (n: number) =>
      `Every item has a number of *ports*: ground joints, hose barbs, terminals, hooks… Two items can be assembled when they share a pair of matching ports. The whole atlas uses only the ${n} connection types below; learn them and you can read any assembly diagram and design new setups yourself.`,
    toc: 'Connection types',
    checker: {
      title: 'How do these two items connect?',
      note: "Pick any two items. The result is derived from each item's ports and the fitting table below.",
      first: 'First item',
      second: 'Second item',
      noPorts: 'At least one of the two items has no connection port: it is used on its own (held in the hand, placed alongside, or a self-contained instrument).',
      noPair: 'No pair of ports fits directly. These two items need another item in between, or they simply stand side by side in a setup.',
      via: 'via',
      mismatch: { before: 'different sizes: needs a ', link: 'reducing adapter' },
    },
    matesTitle: 'Ports that fit together',
    howTo: 'How to connect',
    demo: (name: string) => `Illustration: ${name}`,
    dos: 'Do',
    donts: "Don't",
    members: (n: number) => `${n_(n, 'item has', 'items have')} a port of this type`,
    inSetups: (n: number) => ` · used in ${n_(n, 'setup', 'setups')}`,
    setupsLabel: 'Setups:',
  },

  setups: {
    eyebrow: 'Layer 3',
    title: 'Example setups',
    lede: (n: number) =>
      `${n} experiments assembled from the apparatus in the atlas. Each has a diagram, principle, assembly order, procedure, variants and common mistakes.`,
    domain: 'Field',
    level: 'Level',
    all: 'All',
    allLevels: 'All levels',
    count: (n: number) => n_(n, 'setup', 'setups'),
    empty: 'No setup matches these filters.',
    clear: 'Clear filters',
  },

  setup: {
    diagram: (name: string) => `Diagram: ${name}`,
    figCaption: 'Hover over a part to see its role; click it to open its apparatus page.',
    legend: 'Diagram key',
    parts: 'Parts',
    principle: 'Principle',
    assembly: 'Assembly order',
    procedure: 'Procedure',
    variations: 'Other methods and variants',
    cautions: 'Safety notes',
    mistakes: 'Common mistakes',
    connections: 'Connections in this setup',
    connectionsNote: 'Read from the diagram declaration: each row is a pair of ports joined together.',
    col: { family: 'Connection', from: 'From', to: 'To', via: 'Via' },
    direct: 'direct',
    inventory: 'Apparatus to prepare',
    related: 'Related setups',
  },

  safety: {
    eyebrow: 'Read before you assemble',
    title: 'Laboratory safety',
    before: 'Before you start',
    ppe: 'Protective and safety equipment',
    hazards: 'Rules by type of hazard',
    incidents: 'When something goes wrong',
    doNow: 'Do now',
    never: 'Never',
    after: 'When you finish',
    linkFamily: (name: string) => `Connection: ${name}`,
  },

  notFound: {
    title: (what: 'page' | 'apparatus' | 'setup'): string =>
      ({ page: 'Page not found', apparatus: 'Apparatus not found', setup: 'Setup not found' })[what],
    body: 'The address may have changed or been mistyped.',
    catalog: 'Apparatus catalog',
    setups: 'Example setups',
  },
};

export type Messages = typeof en;
