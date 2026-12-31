import type { ApparatusId } from '../../data/apparatus/index.ts';
import type { ApparatusText, Prose } from '../types.ts';
import { containers } from './apparatus/containers.ts';
import { separation } from './apparatus/separation.ts';
import { general } from './apparatus/general.ts';
import { physics } from './apparatus/physics.ts';
import { setups } from './setups.ts';
import { families } from './families.ts';
import { safety } from './safety.ts';

/**
 * All the prose loaded per language. This file is the entry of a separate chunk (dynamic import in src/content/index.ts).
 * The four apparatus files together must cover every id: tests/unit/i18n.test.ts checks that.
 */
export const prose: Prose = {
  apparatus: { ...containers, ...separation, ...general, ...physics } as Record<ApparatusId, ApparatusText>,
  setups,
  families,
  safety,
};
