/**
 * The data model of Apparatus.
 *
 * Three layers, from small to large:
 *   1. Apparatus   the "atom": one item, with PORTS that connect it to other items.
 *   2. Family      the "bond": the rule for mating two kinds of port (ground joint, hose, stopper, clamp…).
 *   3. Setup       the "molecule": several items connected into one experimental rig.
 *
 * Structure (ids, ports, connections) is kept apart from text (src/content/<locale>), so that
 *   - it can be checked automatically (tests/unit/integrity.test.ts),
 *   - a language can be added without touching the structure.
 */

export type Domain = 'chemistry' | 'physics' | 'biology' | 'general';

export type Category =
  | 'container' // Vessels & reaction flasks
  | 'volumetric' // Volumetric glassware
  | 'separation' // Filtration, extraction & distillation
  | 'joint' // Joints & adapters
  | 'gas' // Gas preparation & handling
  | 'heating' // Heating
  | 'support' // Supports & clamps
  | 'tool' // Hand tools
  | 'measurement' // Measurement
  | 'electricity' // Electricity & magnetism
  | 'mechanics' // Mechanics
  | 'optics' // Optics
  | 'thermal' // Heat & sound
  | 'biology' // Biology & microscopy
  | 'equipment' // Equipment
  | 'safety'; // Safety

/**
 * Kind of port. Two ports connect when the pair (kind A, kind B) is in the MATES table
 * (src/data/mates.ts). This is the "grammar" of every assembly.
 */
export type PortKind =
  // Ground-glass joint
  | 'joint-cone' // cone (male)
  | 'joint-socket' // socket (female)
  // Hose
  | 'hose-barb' // ridged barb (olive) that tubing is pushed onto
  | 'tube-end' // plain end of a glass tube
  | 'tubing' // end of a rubber / silicone tube
  // Stopper
  | 'neck' // plain neck (takes a stopper; also the opening for pouring in)
  | 'stopper' // body of a rubber / cork stopper
  | 'bore' // hole through a stopper
  | 'stem' // tube or stem that passes through a stopper bore
  // Pouring & dipping (not sealed)
  | 'mouth' // open mouth
  | 'outlet' // pouring spout, dropper tip, funnel stem
  | 'probe' // probe dipped into a liquid
  // Stands & clamps
  | 'rod' // stand rod
  | 'boss' // boss head that fixes to the rod
  | 'jaw' // clamp jaws
  | 'grip' // zone of an item that may be clamped
  // Resting & heating
  | 'base' // base of an item
  | 'surface' // support surface
  | 'heat-source' // flame / heat source
  | 'heat-target' // where the heat is applied
  // Electricity
  | 'terminal' // terminal / 4 mm socket
  | 'lead' // lead end (banana plug, crocodile clip)
  // Optics
  | 'rail' // optical bench rail
  | 'rider' // rider
  // Hanging
  | 'hook' // hook
  | 'eye' // eye / loop
  // Microscopy
  | 'stage' // stage
  | 'slide'; // slide

export type FamilyId =
  | 'ground-joint'
  | 'hose'
  | 'stopper'
  | 'pour'
  | 'clamp'
  | 'support'
  | 'electrical'
  | 'optical'
  | 'hanging'
  | 'microscopy';

export interface Port {
  /** Same as the name of the anchor in the item's glyph. */
  id: string;
  kind: PortKind;
  /** Size, e.g. '24/29' for a ground joint. When both ports have a size, the sizes must be equal. */
  size?: string;
  /**
   * Fit class: tells apart ports of the same kind that are not interchangeable
   * (a cooling-water arm and a gas arm; the jaws of a test-tube holder and the body of a condenser).
   * When both ports declare a class, the classes must match; a port without a class fits any.
   */
  fit?: Fit;
}

export type Fit =
  | 'coolant' // cooling water
  | 'gas' // gas and vacuum lines
  | 'fuel' // fuel gas
  | 'pipette' // suction end of a pipette
  | 'neck' // flask neck
  | 'tube' // tube body: burette, column, condenser
  | 'test-tube' // test tube
  | 'crucible' // crucible
  | 'flat' // flat base and flat support surface
  | 'round' // round bottom and a cupped support (heating mantle, flask ring)
  | 'ring' // funnel body resting on a ring
  | 'track'; // wheels on a runway

/** The structural part of an item of apparatus. No text: names, port labels and descriptions live in src/content/<locale>/. */
export interface ApparatusDef {
  domains: Domain[];
  category: Category;
  ports: Port[];
}

// ───────────────────────────── Setup ─────────────────────────────

/** Optional drawing parameters of a glyph. */
export interface GlyphProps {
  /** Liquid level, 0..1. */
  level?: number;
  /** Colour of the liquid. */
  tone?: 'water' | 'amber' | 'pink' | 'green' | 'violet' | 'brown' | 'clear';
  /** Flame lit / lamp on / running. */
  on?: boolean;
  /** Drawing variant, specific to the glyph. */
  variant?: string;
}

/** Reference to an anchor: 'partKey.anchorName'. */
export type Ref = `${string}.${string}`;

export interface SetupPart {
  /** Unique key within the diagram. */
  key: string;
  apparatus: string;
  /** Free placement: coordinates of the glyph's top-left corner, in diagram coordinates. */
  at?: [number, number];
  /** Rotation (degrees, clockwise) of a freely placed part. */
  rot?: number;
  /** Mirror horizontally. */
  flip?: boolean;
  /**
   * Rigid attachment: places the part so that its anchor `port` coincides with the target anchor `to`, the two facing each other.
   * `gap` backs off along the target's direction; `slide` shifts at right angles to it.
   */
  attach?: { port: string; to: Ref; gap?: number; slide?: number; turn?: number };
  props?: GlyphProps;
  /** The part's role in this setup. Filled in from the language's text (localizeDiagram), never written in the structure. */
  role?: string;
  /** Offset of the number tag from its default position. */
  tag?: [number, number];
  /** Not numbered and left out of the legend (a minor part). */
  silent?: boolean;
}

/**
 * One end of a link: a port ("key.port"), or a free point on the diagram.
 * A free point may declare `port` to say which port it stands for in the assembly
 * (e.g. the end of a string tied to a stand rod through a clamp): the drawing uses `at`, the connection table uses `port`.
 */
export type LinkEnd = Ref | { at: [number, number]; dir?: number; port?: Ref };

export interface SetupLink {
  kind: 'hose' | 'wire' | 'clamp' | 'ring' | 'string' | 'ray';
  from: LinkEnd;
  to: LinkEnd;
  /** Intermediate points (diagram coordinates). */
  via?: [number, number][];
  /** Wires: 'u' leaves along the terminal's direction for `depth`, then joins the two ends; 'hv' / 'vh' make one right-angle bend. */
  route?: 'u' | 'hv' | 'vh' | 'straight';
  depth?: number;
  tone?: 'red' | 'black' | 'blue' | 'accent';
  /** The apparatus this link stands for (by default, the one for its kind). */
  apparatus?: string;
  /** Note shown in the connection table. Filled in from the language's text. */
  note?: string;
  dashed?: boolean;
  /** Junction dots (T-joints between wires), in diagram coordinates. */
  dots?: [number, number][];
}

export interface SetupNote {
  at: [number, number];
  /** Text of the note. Filled in from the language's text, in the order of the notes in the diagram. */
  text?: string;
  align?: 'start' | 'middle' | 'end';
  /** Draw an arrow from the label to this point. */
  arrowTo?: [number, number];
}

export interface Diagram {
  parts: SetupPart[];
  links?: SetupLink[];
  notes?: SetupNote[];
  /** Draw the bench top at this y. */
  bench?: number;
}

/** The structural part of a setup. Its text lives in src/content/<locale>/setups.ts. */
export interface SetupDef {
  id: string;
  domains: Domain[];
  level: 1 | 2 | 3;
  diagram: Diagram;
  related?: string[];
}

/** Connection type: a family of mating rules between kinds of port. The structural part is only the demo diagram. */
export interface FamilyDef {
  id: FamilyId;
  demo: Diagram;
}
