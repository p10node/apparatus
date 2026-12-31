import type { FamilyId, Port, PortKind, SetupLink } from './types.ts';

/**
 * The mate table: which pairs of port kinds connect, and under which connection type.
 * The single source of truth for every check and every "connects to" suggestion.
 */
export const MATES: { family: FamilyId; a: PortKind; b: PortKind }[] = [
  { family: 'ground-joint', a: 'joint-cone', b: 'joint-socket' },

  { family: 'hose', a: 'hose-barb', b: 'tubing' },
  { family: 'hose', a: 'tube-end', b: 'tubing' },

  { family: 'stopper', a: 'stopper', b: 'neck' },
  { family: 'stopper', a: 'tube-end', b: 'bore' },
  { family: 'stopper', a: 'stem', b: 'bore' },

  { family: 'pour', a: 'outlet', b: 'mouth' },
  { family: 'pour', a: 'outlet', b: 'neck' },
  { family: 'pour', a: 'outlet', b: 'joint-socket' },
  { family: 'pour', a: 'probe', b: 'mouth' },
  { family: 'pour', a: 'probe', b: 'neck' },
  { family: 'pour', a: 'probe', b: 'joint-socket' },

  { family: 'clamp', a: 'boss', b: 'rod' },
  { family: 'clamp', a: 'jaw', b: 'grip' },

  { family: 'support', a: 'base', b: 'surface' },
  { family: 'support', a: 'heat-source', b: 'heat-target' },
  { family: 'support', a: 'heat-source', b: 'base' },

  { family: 'electrical', a: 'lead', b: 'terminal' },
  { family: 'optical', a: 'rider', b: 'rail' },
  { family: 'hanging', a: 'hook', b: 'eye' },
  { family: 'microscopy', a: 'slide', b: 'stage' },
];

export function familyOf(a: PortKind, b: PortKind): FamilyId | null {
  for (const m of MATES) {
    if ((m.a === a && m.b === b) || (m.a === b && m.b === a)) return m.family;
  }
  return null;
}

/** The port kinds that mate with `kind`. */
export function matesOf(kind: PortKind): { kind: PortKind; family: FamilyId }[] {
  const out: { kind: PortKind; family: FamilyId }[] = [];
  for (const m of MATES) {
    if (m.a === kind) out.push({ kind: m.b, family: m.family });
    else if (m.b === kind) out.push({ kind: m.a, family: m.family });
  }
  return out;
}

/** The port kinds that belong to one connection type. */
export function kindsOf(family: FamilyId): PortKind[] {
  const set = new Set<PortKind>();
  for (const m of MATES) {
    if (m.family === family) {
      set.add(m.a);
      set.add(m.b);
    }
  }
  return [...set];
}

/**
 * A flexible link in a diagram (hose, wire, clamp…) stands for an intermediate item of apparatus.
 * `from` / `to`: the port kinds allowed at each end.
 */
export const LINK_RULES: Record<
  SetupLink['kind'],
  { family: FamilyId; from: PortKind[]; to: PortKind[]; apparatus?: string }
> = {
  hose: { family: 'hose', from: ['hose-barb', 'tube-end'], to: ['hose-barb', 'tube-end'], apparatus: 'rubber-tubing' },
  wire: { family: 'electrical', from: ['terminal'], to: ['terminal'], apparatus: 'connecting-wire' },
  clamp: { family: 'clamp', from: ['rod'], to: ['grip'], apparatus: 'clamp' },
  ring: { family: 'support', from: ['rod'], to: ['base'], apparatus: 'ring-clamp' },
  string: { family: 'hanging', from: ['hook', 'eye', 'rod', 'grip'], to: ['hook', 'eye'] },
  ray: { family: 'optical', from: [], to: [] },
};

/** Fit class: when both ports declare one, the classes must match. */
export const fitOk = (a: Port, b: Port) => !a.fit || !b.fit || a.fit === b.fit;

export interface Mate {
  family: FamilyId;
  /** The intermediate apparatus, when the connection is a flexible link (hose, wire, clamp, ring). */
  via?: string;
  /** The right kinds of port but different sizes: a reducing adapter is needed. */
  sizeMismatch?: boolean;
}

/**
 * Whether two given ports mate. Checked in order: the fit class, the direct mate table (with sizes),
 * then flexible links through an intermediate item. Every "connects to" suggestion in the interface goes through this function.
 */
export function matePorts(a: Port, b: Port): Mate | null {
  if (!fitOk(a, b)) return null;
  const family = familyOf(a.kind, b.kind);
  if (family) return a.size && b.size && a.size !== b.size ? { family, sizeMismatch: true } : { family };
  for (const kind of ['hose', 'wire', 'clamp', 'ring'] as const) {
    const rule = LINK_RULES[kind];
    if (!rule.apparatus) continue;
    const forward = rule.from.includes(a.kind) && rule.to.includes(b.kind);
    const backward = rule.from.includes(b.kind) && rule.to.includes(a.kind);
    if (!forward && !backward) continue;
    // A ring only takes a "seat" port (funnel, separating funnel, gauze, pipeclay triangle), not every kind of base.
    if (kind === 'ring' && (forward ? b : a).id !== 'seat') continue;
    return { family: rule.family, via: rule.apparatus };
  }
  return null;
}
