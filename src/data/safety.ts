import type { HazardId } from '../content/types.ts';
import type { FamilyId } from './types.ts';

/**
 * The structural part of the hazard groups of the safety page: their order, and the page each one points to.
 * The text lives in src/content/<locale>/safety.ts.
 */
export const HAZARDS: { id: HazardId; link: { family: FamilyId } | { apparatus: string } }[] = [
  { id: 'glass', link: { family: 'stopper' } },
  { id: 'heat', link: { family: 'support' } },
  { id: 'chemicals', link: { apparatus: 'fume-hood' } },
  { id: 'gas', link: { family: 'hose' } },
  { id: 'electricity', link: { family: 'electrical' } },
  { id: 'light', link: { family: 'optical' } },
  { id: 'biology', link: { family: 'microscopy' } },
];
