import type { FamilyId, Port, PortKind, SetupLink } from './types.ts';

/**
 * Bảng ghép: cặp loại cổng nào nối được với nhau, và thuộc kiểu nối nào.
 * Đây là nguồn sự thật duy nhất cho mọi phép kiểm tra và mọi gợi ý "nối được với".
 */
export const MATES: { family: FamilyId; a: PortKind; b: PortKind }[] = [
  { family: 'ground-joint', a: 'joint-cone', b: 'joint-socket' },

  { family: 'hose', a: 'hose-barb', b: 'tubing' },
  { family: 'hose', a: 'tube-end', b: 'tubing' },

  { family: 'stopper', a: 'stopper', b: 'neck' },
  { family: 'stopper', a: 'tube-end', b: 'bore' },
  { family: 'stopper', a: 'stem', b: 'bore' },

  { family: 'pour', a: 'outlet', b: 'mouth' },
  { family: 'pour', a: 'outlet', b: 'neck' },
  { family: 'pour', a: 'outlet', b: 'joint-socket' },
  { family: 'pour', a: 'probe', b: 'mouth' },
  { family: 'pour', a: 'probe', b: 'neck' },
  { family: 'pour', a: 'probe', b: 'joint-socket' },

  { family: 'clamp', a: 'boss', b: 'rod' },
  { family: 'clamp', a: 'jaw', b: 'grip' },

  { family: 'support', a: 'base', b: 'surface' },
  { family: 'support', a: 'heat-source', b: 'heat-target' },
  { family: 'support', a: 'heat-source', b: 'base' },

  { family: 'electrical', a: 'lead', b: 'terminal' },
  { family: 'optical', a: 'rider', b: 'rail' },
  { family: 'hanging', a: 'hook', b: 'eye' },
  { family: 'microscopy', a: 'slide', b: 'stage' },
];

export function familyOf(a: PortKind, b: PortKind): FamilyId | null {
  for (const m of MATES) {
    if ((m.a === a && m.b === b) || (m.a === b && m.b === a)) return m.family;
  }
  return null;
}

/** Các loại cổng ghép được với `kind`. */
export function matesOf(kind: PortKind): { kind: PortKind; family: FamilyId }[] {
  const out: { kind: PortKind; family: FamilyId }[] = [];
  for (const m of MATES) {
    if (m.a === kind) out.push({ kind: m.b, family: m.family });
    else if (m.b === kind) out.push({ kind: m.a, family: m.family });
  }
  return out;
}

/** Các loại cổng thuộc một kiểu nối. */
export function kindsOf(family: FamilyId): PortKind[] {
  const set = new Set<PortKind>();
  for (const m of MATES) {
    if (m.family === family) {
      set.add(m.a);
      set.add(m.b);
    }
  }
  return [...set];
}

/**
 * Mối nối mềm trong sơ đồ (ống, dây, kẹp...) đại diện cho một dụng cụ trung gian.
 * `from` / `to`: loại cổng được phép ở hai đầu.
 */
export const LINK_RULES: Record<
  SetupLink['kind'],
  { family: FamilyId; from: PortKind[]; to: PortKind[]; apparatus?: string }
> = {
  hose: { family: 'hose', from: ['hose-barb', 'tube-end'], to: ['hose-barb', 'tube-end'], apparatus: 'rubber-tubing' },
  wire: { family: 'electrical', from: ['terminal'], to: ['terminal'], apparatus: 'connecting-wire' },
  clamp: { family: 'clamp', from: ['rod'], to: ['grip'], apparatus: 'clamp' },
  ring: { family: 'support', from: ['rod'], to: ['base'], apparatus: 'ring-clamp' },
  string: { family: 'hanging', from: ['hook', 'eye', 'rod', 'grip'], to: ['hook', 'eye'] },
  ray: { family: 'optical', from: [], to: [] },
};

/** Lớp tương thích: hai cổng đều khai lớp thì lớp phải trùng nhau. */
export const fitOk = (a: Port, b: Port) => !a.fit || !b.fit || a.fit === b.fit;

export interface Mate {
  family: FamilyId;
  /** Dụng cụ trung gian nếu là mối nối mềm (ống, dây, kẹp, vòng đỡ). */
  via?: string;
  /** Đúng loại cổng nhưng khác cỡ: cần khớp chuyển. */
  sizeMismatch?: boolean;
}

/**
 * Hai cổng cụ thể có ghép được với nhau không. Xét lần lượt: lớp tương thích, bảng ghép trực tiếp (kèm cỡ),
 * rồi các mối nối mềm qua dụng cụ trung gian. Mọi gợi ý "nối được với" trong giao diện đều đi qua hàm này.
 */
export function matePorts(a: Port, b: Port): Mate | null {
  if (!fitOk(a, b)) return null;
  const family = familyOf(a.kind, b.kind);
  if (family) return a.size && b.size && a.size !== b.size ? { family, sizeMismatch: true } : { family };
  for (const kind of ['hose', 'wire', 'clamp', 'ring'] as const) {
    const rule = LINK_RULES[kind];
    if (!rule.apparatus) continue;
    const forward = rule.from.includes(a.kind) && rule.to.includes(b.kind);
    const backward = rule.from.includes(b.kind) && rule.to.includes(a.kind);
    if (!forward && !backward) continue;
    // Vòng đỡ chỉ nhận cổng "seat" (phễu, phễu chiết, lưới, tam giác sứ), không phải mọi loại đáy.
    if (kind === 'ring' && (forward ? b : a).id !== 'seat') continue;
    return { family: rule.family, via: rule.apparatus };
  }
  return null;
}
