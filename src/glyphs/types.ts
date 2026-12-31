import type { FC } from 'react';
import type { GlyphProps } from '../data/types.ts';

/**
 * Điểm neo trên hình vẽ.
 *  - (x, y): tọa độ trong hệ cục bộ của glyph (gốc ở góc trên-trái, y hướng xuống).
 *  - dir: hướng "đi ra" khỏi dụng cụ tại cổng đó, tính bằng độ: 0 = phải, 90 = xuống, 180 = trái, -90 = lên.
 *  - r: nửa bề rộng của phần được kẹp (chỉ dùng cho anchor loại grip).
 *
 * Hai dụng cụ nối cứng với nhau khi hai anchor trùng vị trí và hai hướng đối nhau —
 * bộ máy lắp ghép (src/engine/assemble.ts) tự tính phép quay + tịnh tiến từ quy tắc này.
 */
export interface Anchor {
  x: number;
  y: number;
  dir: number;
  r?: number;
}

export interface Glyph {
  /** Kích thước khung hình. Đơn vị dùng chung cho mọi glyph: khớp nhám 24/29 rộng 20, ống thủy tinh rộng 6. */
  w: number;
  h: number;
  anchors: Record<string, Anchor>;
  Draw: FC<GlyphProps>;
  /** Vị trí mặc định của nhãn số trong sơ đồ (tọa độ cục bộ, có thể nằm ngoài khung). */
  tag?: [number, number];
}

export type GlyphSet = Record<string, Glyph>;
