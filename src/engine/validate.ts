import type { Diagram, FamilyId, Port, SetupLink } from '../data/types.ts';
import { getApparatus, getPort } from '../data/apparatus/index.ts';
import { LINK_RULES, familyOf, fitOk } from '../data/mates.ts';
import { assemble } from './assemble.ts';

export interface ConnectionEnd {
  key: string;
  apparatus: string;
  port: Port;
}

export interface ConnectionRow {
  family: FamilyId;
  a: ConnectionEnd;
  b: ConnectionEnd;
  /** Dụng cụ trung gian (ống mềm, dây, kẹp...) nếu là mối nối mềm. */
  via?: string;
  linkKind?: SetupLink['kind'];
  note?: string;
}

/** Cổng mà một đầu mối nối đại diện (đầu tự do chỉ có nếu khai `port`). */
const refOf = (end: SetupLink['from']): string | undefined => (typeof end === 'string' ? end : end.port);

const split = (ref: string): [string, string] => {
  const i = ref.indexOf('.');
  return [ref.slice(0, i), ref.slice(i + 1)];
};

function endOf(diagram: Diagram, key: string, portId: string): ConnectionEnd | null {
  const part = diagram.parts.find((p) => p.key === key);
  if (!part) return null;
  const port = getPort(part.apparatus, portId);
  return port ? { key, apparatus: part.apparatus, port } : null;
}

/** Danh sách mối nối có ý nghĩa (cả hai đầu đều là cổng đã khai trong registry). */
export function listConnections(diagram: Diagram): ConnectionRow[] {
  const rows: ConnectionRow[] = [];
  for (const part of diagram.parts) {
    if (!part.attach) continue;
    const [tk, tp] = split(part.attach.to);
    const a = endOf(diagram, part.key, part.attach.port);
    const b = endOf(diagram, tk, tp);
    if (!a || !b) continue;
    const family = familyOf(a.port.kind, b.port.kind);
    if (family) rows.push({ family, a, b });
  }
  for (const link of diagram.links ?? []) {
    if (link.kind === 'ray') continue;
    const fromRef = refOf(link.from);
    const toRef = refOf(link.to);
    if (!fromRef || !toRef) continue;
    const [fk, fp] = split(fromRef);
    const [tk, tp] = split(toRef);
    const a = endOf(diagram, fk, fp);
    const b = endOf(diagram, tk, tp);
    if (!a || !b) continue;
    const rule = LINK_RULES[link.kind];
    rows.push({ family: rule.family, a, b, via: link.apparatus ?? rule.apparatus, linkKind: link.kind, note: link.note });
  }
  return rows;
}

/** Dụng cụ dùng trong sơ đồ: bộ phận + dụng cụ trung gian của các mối nối mềm, kèm số lượng. */
export function listApparatus(diagram: Diagram): { id: string; count: number; viaLink: boolean }[] {
  const counts = new Map<string, { count: number; viaLink: boolean }>();
  const add = (id: string, viaLink: boolean) => {
    const cur = counts.get(id);
    if (cur) cur.count++;
    else counts.set(id, { count: 1, viaLink });
  };
  for (const p of diagram.parts) add(p.apparatus, false);
  for (const l of diagram.links ?? []) {
    const id = l.apparatus ?? LINK_RULES[l.kind].apparatus;
    if (id) add(id, true);
  }
  return [...counts].map(([id, v]) => ({ id, ...v }));
}

/** Kiểm tra một sơ đồ: trả về danh sách lỗi (rỗng nếu hợp lệ). */
export function validateDiagram(diagram: Diagram): string[] {
  const errors: string[] = [];
  for (const part of diagram.parts) {
    if (!getApparatus(part.apparatus)) errors.push(`${part.key}: dụng cụ "${part.apparatus}" không có trong registry`);
    if (!part.attach && !part.at) errors.push(`${part.key}: thiếu cả "at" lẫn "attach"`);
    if (!part.attach) continue;
    const [tk, tp] = split(part.attach.to);
    const target = diagram.parts.find((p) => p.key === tk);
    if (!target) continue; // assemble() đã báo
    const pa = getPort(part.apparatus, part.attach.port);
    const pb = getPort(target.apparatus, tp);
    // Một đầu là anchor phụ (không phải cổng) thì chỉ là định vị, không kiểm tra ghép.
    if (!pa || !pb) continue;
    if (!familyOf(pa.kind, pb.kind)) {
      errors.push(`${part.key}.${pa.id} (${pa.kind}) không ghép được với ${tk}.${pb.id} (${pb.kind})`);
    }
    if (!fitOk(pa, pb)) {
      errors.push(`${part.key}.${pa.id} (lớp ${pa.fit}) không dùng chung với ${tk}.${pb.id} (lớp ${pb.fit})`);
    }
    if (pa.size && pb.size && pa.size !== pb.size) {
      errors.push(`${part.key}.${pa.id} cỡ ${pa.size} khác cỡ ${tk}.${pb.id} ${pb.size} — cần khớp chuyển cỡ`);
    }
  }
  (diagram.links ?? []).forEach((link, i) => {
    const rule = LINK_RULES[link.kind];
    if (link.apparatus && !getApparatus(link.apparatus)) errors.push(`link #${i + 1}: dụng cụ "${link.apparatus}" không có`);
    if (link.kind === 'ray') return;
    const check = (end: SetupLink['from'], allowed: string[], side: string): Port | null => {
      const ref = refOf(end);
      if (!ref) return null;
      const [k, pid] = split(ref);
      const part = diagram.parts.find((p) => p.key === k);
      if (!part) {
        // Đầu dạng chuỗi đã được assemble() báo; đầu tự do có `port` thì phải tự kiểm tra ở đây.
        if (typeof end !== 'string') errors.push(`link #${i + 1}: "${ref}" trỏ tới bộ phận không có trong sơ đồ`);
        return null;
      }
      const port = getPort(part.apparatus, pid);
      if (!port) {
        if (typeof end !== 'string') errors.push(`link #${i + 1}: "${ref}" không phải là cổng của ${part.apparatus}`);
        return null; // anchor phụ
      }
      if (!allowed.includes(port.kind)) {
        errors.push(`link #${i + 1} (${link.kind}) đầu ${side} ${ref} là "${port.kind}", cần một trong: ${allowed.join(', ')}`);
      }
      return port;
    };
    const from = check(link.from, rule.from, 'from');
    const to = check(link.to, rule.to, 'to');
    if (from && to && !fitOk(from, to)) {
      errors.push(`link #${i + 1} (${link.kind}): ${refOf(link.from)} (lớp ${from.fit}) không dùng chung với ${refOf(link.to)} (lớp ${to.fit})`);
    }
  });
  errors.push(...assemble(diagram).errors);
  return errors;
}
