import type { ApparatusDef, Category, Domain } from '../types.ts';
import { glassware } from './glassware.ts';
import { volumetric } from './volumetric.ts';
import { separation } from './separation.ts';
import { joints } from './joints.ts';
import { gas } from './gas.ts';
import { heating } from './heating.ts';
import { support } from './support.ts';
import { tools } from './tools.ts';
import { measurement } from './measurement.ts';
import { electricity } from './electricity.ts';
import { mechanics } from './mechanics.ts';
import { optics } from './optics.ts';
import { thermal, biology, equipment, safety } from './misc.ts';

/** Every item of apparatus. The order here is the display order in the catalog. */
export const APPARATUS = {
  ...glassware,
  ...volumetric,
  ...separation,
  ...joints,
  ...gas,
  ...heating,
  ...support,
  ...tools,
  ...measurement,
  ...electricity,
  ...mechanics,
  ...optics,
  ...thermal,
  ...biology,
  ...equipment,
  ...safety,
} satisfies Record<string, ApparatusDef>;

export type ApparatusId = keyof typeof APPARATUS;

export const APPARATUS_IDS = Object.keys(APPARATUS) as ApparatusId[];

const table: Record<string, ApparatusDef> = APPARATUS;

export const isApparatusId = (id: string): id is ApparatusId => Object.hasOwn(table, id);

export function getApparatus(id: string): ApparatusDef | undefined {
  return Object.hasOwn(table, id) ? table[id] : undefined;
}

export function getPort(id: string, portId: string) {
  return getApparatus(id)?.ports.find((x) => x.id === portId);
}

export const byCategory = (category: Category) => APPARATUS_IDS.filter((id) => table[id]!.category === category);
export const byDomain = (domain: Domain) => APPARATUS_IDS.filter((id) => table[id]!.domains.includes(domain));
