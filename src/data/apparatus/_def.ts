import type { ApparatusDef, Fit, Port, PortKind } from '../types.ts';

/** Viết gọn một cổng. Tham số thứ ba là cỡ (chuỗi) hoặc { size, fit }. Nhãn cổng nằm ở src/content/<locale>/names.ts. */
export const p = (id: string, kind: PortKind, extra?: string | { size?: string; fit?: Fit }): Port => {
  const port: Port = { id, kind };
  if (typeof extra === 'string') port.size = extra;
  else if (extra) {
    if (extra.size) port.size = extra.size;
    if (extra.fit) port.fit = extra.fit;
  }
  return port;
};

/** Giữ nguyên kiểu khóa (id) để suy ra ApparatusId. */
export const group = <T extends Record<string, ApparatusDef>>(defs: T): T => defs;

export const J24 = '24/29';
export const J14 = '14/23';
