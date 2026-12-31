import type { SetupDef } from '../types.ts';
import { chemistrySetups } from './chemistry.ts';
import { physicsSetups } from './physics.ts';

export const SETUPS: SetupDef[] = [...chemistrySetups, ...physicsSetups];

export const getSetup = (id: string) => SETUPS.find((s) => s.id === id);
