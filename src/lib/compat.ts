import type { FamilyId, Port } from '../data/types.ts';
import { APPARATUS_IDS, getApparatus } from '../data/apparatus/index.ts';
import { SETUPS } from '../data/setups/index.ts';
import { kindsOf, matePorts } from '../data/mates.ts';
import { listConnections } from '../engine/validate.ts';

export interface Pairing {
  family: FamilyId;
  /** Cổng trên dụng cụ thứ nhất. */
  a: Port;
  /** Cổng trên dụng cụ thứ hai. */
  b: Port;
  /** Dụng cụ trung gian (ống mềm, dây nối, kẹp...). */
  via?: string;
  /** Cùng loại khớp nhưng khác cỡ: cần khớp chuyển. */
  sizeMismatch?: boolean;
}

function pairPorts(a: Port, b: Port): Pairing | null {
  const m = matePorts(a, b);
  return m ? { family: m.family, a, b, via: m.via, sizeMismatch: m.sizeMismatch } : null;
}

/** Mọi cách ghép giữa hai dụng cụ, suy ra từ loại cổng. */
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
  // Ghép trực tiếp đúng cỡ trước, rồi tới ghép qua trung gian, cuối cùng là khác cỡ.
  const rank = (p: Pairing) => (p.sizeMismatch ? 2 : p.via ? 1 : 0);
  return out.sort((x, y) => rank(x) - rank(y));
}

export interface Partner {
  id: string;
  port: Port;
  family: FamilyId;
  via?: string;
}

/** Những dụng cụ khác có cổng ghép được với cổng này (đúng cỡ khớp). Mỗi dụng cụ chỉ lấy một cổng. */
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

/** Các bộ lắp có dùng một dụng cụ (kể cả dụng cụ trung gian của mối nối mềm). */
export function setupsUsing(apparatusId: string) {
  return SETUPS.filter(
    (s) =>
      s.diagram.parts.some((p) => p.apparatus === apparatusId) ||
      listConnections(s.diagram).some((c) => c.via === apparatusId),
  );
}

/** Các bộ lắp có ít nhất một mối nối thuộc kiểu này. */
export function setupsWithFamily(family: FamilyId) {
  return SETUPS.filter((s) => listConnections(s.diagram).some((c) => c.family === family));
}

/** Các dụng cụ có ít nhất một cổng thuộc kiểu nối này. */
export function apparatusInFamily(family: FamilyId): string[] {
  const kinds = kindsOf(family);
  return APPARATUS_IDS.filter((id) => getApparatus(id)!.ports.some((p) => kinds.includes(p.kind)));
}
