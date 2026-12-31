import type { GlyphProps } from '../data/types.ts';
import { getGlyph } from '../glyphs/index.ts';
import { GlyphView } from './GlyphView.tsx';

/** Trạng thái mặc định cho hình thu nhỏ: có chất lỏng, đang bật. */
export const SHOWCASE: GlyphProps = { level: 0.42, on: true };

/** Hình thu nhỏ của một dụng cụ. Dụng cụ rất dài và mảnh được đặt chéo để dùng hết khung. */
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
