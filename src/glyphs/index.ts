import type { Glyph, GlyphSet } from './types.ts';
import { vessels } from './chem-vessels.tsx';
import { train } from './chem-train.tsx';
import { bench } from './chem-bench.tsx';
import { physics } from './physics.tsx';
import { misc } from './misc.tsx';

export const GLYPHS: GlyphSet = { ...vessels, ...train, ...bench, ...physics, ...misc };

export const getGlyph = (id: string): Glyph | undefined => (Object.hasOwn(GLYPHS, id) ? GLYPHS[id] : undefined);

export type { Anchor, Glyph, GlyphSet } from './types.ts';
