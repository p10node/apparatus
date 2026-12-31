/**
 * Compares the shape of two text sets (reference and translation): same keys, arrays of the same length, no empty string,
 * and structural keys (such as `id`) keep their value. Used by tests/unit/i18n.test.ts and scripts/i18n-parity.ts.
 */
export interface ParityIssue {
  path: string;
  problem: string;
}

const STRUCTURAL = new Set(['id']);
/** Keys each language is free with: they may be missing and have any length (aliases differ between languages). */
const FREE = new Set(['aliases']);

export function compareShape(ref: unknown, tr: unknown, path = '', out: ParityIssue[] = []): ParityIssue[] {
  const kind = (v: unknown) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
  const key = path.slice(path.lastIndexOf('.') + 1);
  if (kind(ref) !== kind(tr)) {
    out.push({ path, problem: tr === undefined ? 'missing' : `type ${kind(tr)}, expected ${kind(ref)}` });
    return out;
  }
  if (typeof ref === 'function') {
    // Interface text functions (counts, inserted names): TypeScript checks their signature.
  } else if (typeof ref === 'string') {
    if (!(tr as string).trim()) out.push({ path, problem: 'empty string' });
    else if (STRUCTURAL.has(key) && ref !== tr) out.push({ path, problem: `a structural value must stay the same: "${ref}"` });
  } else if (Array.isArray(ref)) {
    const t = tr as unknown[];
    if (ref.length !== t.length) out.push({ path, problem: `${t.length} items, the reference has ${ref.length}` });
    for (let i = 0; i < Math.min(ref.length, t.length); i++) compareShape(ref[i], t[i], `${path}[${i}]`, out);
  } else if (ref && typeof ref === 'object') {
    const r = ref as Record<string, unknown>;
    const t = tr as Record<string, unknown>;
    for (const k of Object.keys(r)) {
      const p = path ? `${path}.${k}` : k;
      if (FREE.has(k)) continue;
      if (!Object.hasOwn(t, k)) out.push({ path: p, problem: 'missing' });
      else compareShape(r[k], t[k], p, out);
    }
    for (const k of Object.keys(t)) {
      const p = path ? `${path}.${k}` : k;
      if (FREE.has(k)) {
        const v = t[k];
        if (!Array.isArray(v) || v.some((x) => typeof x !== 'string' || !x.trim())) out.push({ path: p, problem: 'must be an array of non-empty strings' });
      } else if (!Object.hasOwn(r, k)) out.push({ path: p, problem: 'extra (not in the reference)' });
    }
  } else if (ref !== tr) {
    out.push({ path, problem: `value ${String(tr)}, the reference has ${String(ref)}` });
  }
  return out;
}

/**
 * Letters that only Vietnamese uses (leaving out the accented letters it shares with French, Portuguese… such as é, à, ô, ã),
 * to catch strings left untranslated without false alarms on proper names such as Leclanché or Büchner.
 */
const VIETNAMESE = /[ăđơưảạằắẳẵặầấẩẫậẻẽẹềếểễệỉĩịỏọồốổỗộờớởỡợủũụừứửữựỳỷỹỵ]/i;

export function untranslated(value: unknown, path = '', out: ParityIssue[] = []): ParityIssue[] {
  if (typeof value === 'string') {
    if (VIETNAMESE.test(value)) out.push({ path, problem: `still in Vietnamese: "${value.slice(0, 60)}"` });
  } else if (Array.isArray(value)) value.forEach((v, i) => untranslated(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) untranslated(v, path ? `${path}.${k}` : k, out);
  return out;
}
