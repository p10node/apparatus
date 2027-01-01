import { APPARATUS_IDS } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS } from '../data/setups/index.ts';

/**
 * Every page of the site, as paths within one language. The prerender step writes one HTML file per path per language
 * (scripts/prerender.tsx) and scripts/llms.ts its Markdown version. A new page added to src/App.tsx is added here too.
 */
export const ROUTES = [
  '/',
  '/apparatus/',
  ...APPARATUS_IDS.map((id) => `/apparatus/${id}/`),
  '/connections/',
  ...FAMILIES.map((f) => `/connections/${f.id}/`),
  '/setups/',
  ...SETUPS.map((s) => `/setups/${s.id}/`),
  '/safety/',
];
