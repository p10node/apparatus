import type { Diagram, FamilyId, Port, SetupLink } from '../data/types.ts';
import { getApparatus, getPort } from '../data/apparatus/index.ts';
import { LINK_RULES, familyOf, fitOk } from '../data/mates.ts';
import { assemble } from './assemble.ts';

export interface ConnectionEnd {
  key: string;
  apparatus: string;
  port: Port;
}

export interface ConnectionRow {
  family: FamilyId;
  a: ConnectionEnd;
  b: ConnectionEnd;
  /** The intermediate apparatus (hose, wire, clamp…), when the connection is a flexible link. */
  via?: string;
  linkKind?: SetupLink['kind'];
  note?: string;
}

/** The port that one end of a link stands for (a free end has one only if it declares `port`). */
const refOf = (end: SetupLink['from']): string | undefined => (typeof end === 'string' ? end : end.port);

const split = (ref: string): [string, string] => {
  const i = ref.indexOf('.');
  return [ref.slice(0, i), ref.slice(i + 1)];
};

function endOf(diagram: Diagram, key: string, portId: string): ConnectionEnd | null {
  const part = diagram.parts.find((p) => p.key === key);
  if (!part) return null;
  const port = getPort(part.apparatus, portId);
  return port ? { key, apparatus: part.apparatus, port } : null;
}

/** The connections that mean something (both ends are ports declared in the registry). */
export function listConnections(diagram: Diagram): ConnectionRow[] {
  const rows: ConnectionRow[] = [];
  for (const part of diagram.parts) {
    if (!part.attach) continue;
    const [tk, tp] = split(part.attach.to);
    const a = endOf(diagram, part.key, part.attach.port);
    const b = endOf(diagram, tk, tp);
    if (!a || !b) continue;
    const family = familyOf(a.port.kind, b.port.kind);
    if (family) rows.push({ family, a, b });
  }
  for (const link of diagram.links ?? []) {
    if (link.kind === 'ray') continue;
    const fromRef = refOf(link.from);
    const toRef = refOf(link.to);
    if (!fromRef || !toRef) continue;
    const [fk, fp] = split(fromRef);
    const [tk, tp] = split(toRef);
    const a = endOf(diagram, fk, fp);
    const b = endOf(diagram, tk, tp);
    if (!a || !b) continue;
    const rule = LINK_RULES[link.kind];
    rows.push({ family: rule.family, a, b, via: link.apparatus ?? rule.apparatus, linkKind: link.kind, note: link.note });
  }
  return rows;
}

/** The apparatus used in a diagram: the parts plus the intermediate apparatus of the flexible links, with counts. */
export function listApparatus(diagram: Diagram): { id: string; count: number; viaLink: boolean }[] {
  const counts = new Map<string, { count: number; viaLink: boolean }>();
  const add = (id: string, viaLink: boolean) => {
    const cur = counts.get(id);
    if (cur) cur.count++;
    else counts.set(id, { count: 1, viaLink });
  };
  for (const p of diagram.parts) add(p.apparatus, false);
  for (const l of diagram.links ?? []) {
    const id = l.apparatus ?? LINK_RULES[l.kind].apparatus;
    if (id) add(id, true);
  }
  return [...counts].map(([id, v]) => ({ id, ...v }));
}

/** Checks a diagram: returns the list of errors (empty when it is valid). */
export function validateDiagram(diagram: Diagram): string[] {
  const errors: string[] = [];
  for (const part of diagram.parts) {
    if (!getApparatus(part.apparatus)) errors.push(`${part.key}: apparatus "${part.apparatus}" is not in the registry`);
    if (!part.attach && !part.at) errors.push(`${part.key}: neither "at" nor "attach"`);
    if (!part.attach) continue;
    const [tk, tp] = split(part.attach.to);
    const target = diagram.parts.find((p) => p.key === tk);
    if (!target) continue; // already reported by assemble()
    const pa = getPort(part.apparatus, part.attach.port);
    const pb = getPort(target.apparatus, tp);
    // An end that is an auxiliary anchor (not a port) only positions the part: no mating check.
    if (!pa || !pb) continue;
    if (!familyOf(pa.kind, pb.kind)) {
      errors.push(`${part.key}.${pa.id} (${pa.kind}) does not mate with ${tk}.${pb.id} (${pb.kind})`);
    }
    if (!fitOk(pa, pb)) {
      errors.push(`${part.key}.${pa.id} (fit ${pa.fit}) cannot be used with ${tk}.${pb.id} (fit ${pb.fit})`);
    }
    if (pa.size && pb.size && pa.size !== pb.size) {
      errors.push(`${part.key}.${pa.id} size ${pa.size} differs from ${tk}.${pb.id} ${pb.size}: a reducing adapter is needed`);
    }
  }
  (diagram.links ?? []).forEach((link, i) => {
    const rule = LINK_RULES[link.kind];
    if (link.apparatus && !getApparatus(link.apparatus)) errors.push(`link #${i + 1}: apparatus "${link.apparatus}" does not exist`);
    if (link.kind === 'ray') return;
    const check = (end: SetupLink['from'], allowed: string[], side: string): Port | null => {
      const ref = refOf(end);
      if (!ref) return null;
      const [k, pid] = split(ref);
      const part = diagram.parts.find((p) => p.key === k);
      if (!part) {
        // A string end was already reported by assemble(); a free end with `port` has to be checked here.
        if (typeof end !== 'string') errors.push(`link #${i + 1}: "${ref}" points to a part that is not in the diagram`);
        return null;
      }
      const port = getPort(part.apparatus, pid);
      if (!port) {
        if (typeof end !== 'string') errors.push(`link #${i + 1}: "${ref}" is not a port of ${part.apparatus}`);
        return null; // auxiliary anchor
      }
      if (!allowed.includes(port.kind)) {
        errors.push(`link #${i + 1} (${link.kind}): the ${side} end ${ref} is "${port.kind}", expected one of: ${allowed.join(', ')}`);
      }
      return port;
    };
    const from = check(link.from, rule.from, 'from');
    const to = check(link.to, rule.to, 'to');
    if (from && to && !fitOk(from, to)) {
      errors.push(`link #${i + 1} (${link.kind}): ${refOf(link.from)} (fit ${from.fit}) cannot be used with ${refOf(link.to)} (fit ${to.fit})`);
    }
  });
  errors.push(...assemble(diagram).errors);
  return errors;
}
