import type { FC } from 'react';
import type { GlyphProps } from '../data/types.ts';

/**
 * An anchor on a drawing.
 *  - (x, y): coordinates in the glyph's own frame (origin at the top-left corner, y pointing down).
 *  - dir: the direction pointing "out" of the item at that port, in degrees: 0 = right, 90 = down, 180 = left, -90 = up.
 *  - r: half the width of the clamped part (only for anchors of kind grip).
 *
 * Two items attach rigidly when two anchors coincide and face each other;
 * the assembly engine (src/engine/assemble.ts) works out the rotation and the translation from that rule.
 */
export interface Anchor {
  x: number;
  y: number;
  dir: number;
  r?: number;
}

export interface Glyph {
  /** Size of the glyph's box. One unit for all glyphs: a 24/29 ground joint is 20 wide, a glass tube 6 wide. */
  w: number;
  h: number;
  anchors: Record<string, Anchor>;
  Draw: FC<GlyphProps>;
  /** Default position of the number tag in a diagram (local coordinates; it may lie outside the box). */
  tag?: [number, number];
}

export type GlyphSet = Record<string, Glyph>;
