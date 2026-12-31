import type { GlyphProps } from '../data/types.ts';
import { getGlyph } from '../glyphs/index.ts';
import { GlyphView } from './GlyphView.tsx';

/** Default state for thumbnails: liquid in, switched on. */
export const SHOWCASE: GlyphProps = { level: 0.42, on: true };

/** Thumbnail of an item of apparatus. Very long, thin items are laid diagonally to use the whole box. */
export function Thumb({ id, props = SHOWCASE, className }: { id: string; props?: GlyphProps; className?: string }) {
  const g = getGlyph(id);
  const ratio = g ? g.h / g.w : 1;
  const shape = ratio > 3.4 ? ' tall' : ratio < 0.2 ? ' wide' : '';
  return (
    <span className={`thumb${shape}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <GlyphView id={id} props={props} pad={6} />
    </span>
  );
}
