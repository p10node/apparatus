import type { FamilyId, Port } from '../data/types.ts';
import { APPARATUS_IDS, getApparatus } from '../data/apparatus/index.ts';
import { SETUPS } from '../data/setups/index.ts';
import { kindsOf, matePorts } from '../data/mates.ts';
import { listConnections } from '../engine/validate.ts';

export interface Pairing {
  family: FamilyId;
  /** The port on the first item. */
  a: Port;
  /** The port on the second item. */
  b: Port;
  /** The intermediate apparatus (hose, connecting wire, clamp…). */
  via?: string;
  /** The same kind of joint but a different size: a reducing adapter is needed. */
  sizeMismatch?: boolean;
}

function pairPorts(a: Port, b: Port): Pairing | null {
  const m = matePorts(a, b);
  return m ? { family: m.family, a, b, via: m.via, sizeMismatch: m.sizeMismatch } : null;
}

/** Every way two items of apparatus can be joined, derived from their port kinds. */
export function pairings(aId: string, bId: string): Pairing[] {
  const A = getApparatus(aId);
  const B = getApparatus(bId);
  if (!A || !B) return [];
  const out: Pairing[] = [];
  for (const a of A.ports) {
    for (const b of B.ports) {
      const p = pairPorts(a, b);
      if (p) out.push(p);
    }
  }
  // Direct mates of the right size first, then those through an intermediate item, and last those of different sizes.
  const rank = (p: Pairing) => (p.sizeMismatch ? 2 : p.via ? 1 : 0);
  return out.sort((x, y) => rank(x) - rank(y));
}

export interface Partner {
  id: string;
  port: Port;
  family: FamilyId;
  via?: string;
}

/** Other apparatus with a port that mates with this one (same joint size). One port per item. */
export function partnersOf(selfId: string, port: Port): Partner[] {
  const out: Partner[] = [];
  for (const id of APPARATUS_IDS) {
    if (id === selfId) continue;
    const def = getApparatus(id)!;
    let best: Partner | null = null;
    for (const other of def.ports) {
      const p = pairPorts(port, other);
      if (!p || p.sizeMismatch) continue;
      const cand: Partner = { id, port: other, family: p.family, via: p.via };
      if (!best || (best.via && !cand.via)) best = cand;
    }
    if (best) out.push(best);
  }
  return out;
}

/** The setups that use an item of apparatus (including the intermediate apparatus of flexible links). */
export function setupsUsing(apparatusId: string) {
  return SETUPS.filter(
    (s) =>
      s.diagram.parts.some((p) => p.apparatus === apparatusId) ||
      listConnections(s.diagram).some((c) => c.via === apparatusId),
  );
}

/** The setups with at least one connection of this type. */
export function setupsWithFamily(family: FamilyId) {
  return SETUPS.filter((s) => listConnections(s.diagram).some((c) => c.family === family));
}

/** The apparatus with at least one port of this connection type. */
export function apparatusInFamily(family: FamilyId): string[] {
  const kinds = kindsOf(family);
  return APPARATUS_IDS.filter((id) => getApparatus(id)!.ports.some((p) => kinds.includes(p.kind)));
}
