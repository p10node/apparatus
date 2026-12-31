/**
 * So hình dạng hai bản văn bản (bản gốc và bản dịch): cùng khóa, mảng cùng độ dài, chuỗi không rỗng,
 * và các khóa cấu trúc (như `id`) giữ nguyên giá trị. Dùng trong tests/unit/i18n.test.ts và scripts/i18n-parity.ts.
 */
export interface ParityIssue {
  path: string;
  problem: string;
}

const STRUCTURAL = new Set(['id']);
/** Khóa mà mỗi ngôn ngữ được tự do: có thể thiếu, độ dài tùy ý (tên gọi khác khác nhau theo ngôn ngữ). */
const FREE = new Set(['aliases']);

export function compareShape(ref: unknown, tr: unknown, path = '', out: ParityIssue[] = []): ParityIssue[] {
  const kind = (v: unknown) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);
  const key = path.slice(path.lastIndexOf('.') + 1);
  if (kind(ref) !== kind(tr)) {
    out.push({ path, problem: tr === undefined ? 'thiếu' : `kiểu ${kind(tr)}, cần ${kind(ref)}` });
    return out;
  }
  if (typeof ref === 'function') {
    // Hàm chữ giao diện (số đếm, chèn tên): chữ ký do TypeScript kiểm tra.
  } else if (typeof ref === 'string') {
    if (!(tr as string).trim()) out.push({ path, problem: 'chuỗi rỗng' });
    else if (STRUCTURAL.has(key) && ref !== tr) out.push({ path, problem: `giá trị cấu trúc phải giữ nguyên: "${ref}"` });
  } else if (Array.isArray(ref)) {
    const t = tr as unknown[];
    if (ref.length !== t.length) out.push({ path, problem: `có ${t.length} mục, bản gốc có ${ref.length}` });
    for (let i = 0; i < Math.min(ref.length, t.length); i++) compareShape(ref[i], t[i], `${path}[${i}]`, out);
  } else if (ref && typeof ref === 'object') {
    const r = ref as Record<string, unknown>;
    const t = tr as Record<string, unknown>;
    for (const k of Object.keys(r)) {
      const p = path ? `${path}.${k}` : k;
      if (FREE.has(k)) continue;
      if (!Object.hasOwn(t, k)) out.push({ path: p, problem: 'thiếu' });
      else compareShape(r[k], t[k], p, out);
    }
    for (const k of Object.keys(t)) {
      const p = path ? `${path}.${k}` : k;
      if (FREE.has(k)) {
        const v = t[k];
        if (!Array.isArray(v) || v.some((x) => typeof x !== 'string' || !x.trim())) out.push({ path: p, problem: 'phải là mảng chuỗi không rỗng' });
      } else if (!Object.hasOwn(r, k)) out.push({ path: p, problem: 'thừa (bản gốc không có)' });
    }
  } else if (ref !== tr) {
    out.push({ path, problem: `giá trị ${String(tr)}, bản gốc ${String(ref)}` });
  }
  return out;
}

/**
 * Chữ cái chỉ có trong tiếng Việt (bỏ các chữ có dấu dùng chung với tiếng Pháp, Bồ Đào Nha… như é, à, ô, ã),
 * để bắt chuỗi quên dịch mà không báo nhầm tên riêng như Leclanché hay Büchner.
 */
const VIETNAMESE = /[ăđơưảạằắẳẵặầấẩẫậẻẽẹềếểễệỉĩịỏọồốổỗộờớởỡợủũụừứửữựỳỷỹỵ]/i;

export function untranslated(value: unknown, path = '', out: ParityIssue[] = []): ParityIssue[] {
  if (typeof value === 'string') {
    if (VIETNAMESE.test(value)) out.push({ path, problem: `còn chữ tiếng Việt: "${value.slice(0, 60)}"` });
  } else if (Array.isArray(value)) value.forEach((v, i) => untranslated(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) untranslated(v, path ? `${path}.${k}` : k, out);
  return out;
}
