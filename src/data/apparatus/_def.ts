import type { ApparatusDef, Fit, Port, PortKind } from '../types.ts';

/** Shorthand for a port. The third argument is a size (a string) or { size, fit }. Port labels live in src/content/<locale>/names.ts. */
export const p = (id: string, kind: PortKind, extra?: string | { size?: string; fit?: Fit }): Port => {
  const port: Port = { id, kind };
  if (typeof extra === 'string') port.size = extra;
  else if (extra) {
    if (extra.size) port.size = extra.size;
    if (extra.fit) port.fit = extra.fit;
  }
  return port;
};

/** Keeps the type of the keys (the ids), so that ApparatusId can be inferred. */
export const group = <T extends Record<string, ApparatusDef>>(defs: T): T => defs;

export const J24 = '24/29';
export const J14 = '14/23';
