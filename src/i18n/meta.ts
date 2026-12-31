/**
 * Tiêu đề, mô tả và URL chuẩn của từng trang: một hàm thuần, dùng chung cho
 *   - trình duyệt (Layout đặt document.title khi đổi trang),
 *   - bước dựng sẵn HTML (scripts/prerender.tsx ghi vào <head>: title, description, canonical, hreflang).
 */
import { matchPath } from 'react-router-dom';
import { APPARATUS_IDS, isApparatusId } from '../data/apparatus/index.ts';
import { FAMILIES, getFamily } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { CATEGORY_ORDER } from '../data/taxonomy.ts';
import type { FamilyId } from '../data/types.ts';
import type { I18n } from './i18n.ts';
import { withSlash } from './locales.ts';

export interface PageMeta {
  title: string;
  description: string;
  /** Đường dẫn (không tiền tố ngôn ngữ) của bản chuẩn của trang này; trang trùng nội dung trỏ về trang gốc. */
  canonical: string;
  found: boolean;
}

/** Bỏ dấu *nhấn mạnh* của chữ giao diện (components/Rich.tsx) và rút gọn cho thẻ description. */
const plain = (s: string, max = 300) => {
  const t = s.replace(/\*([^*]+)\*/g, '$1').replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : t;
};

/** `rest`: đường dẫn trong ngôn ngữ, ví dụ '/apparatus/beaker/' (đã bỏ tiền tố /vi). */
export function pageMeta(t: I18n, rest: string): PageMeta {
  const { m, prose } = t;
  const page = (title: string, description: string, canonical = rest): PageMeta => ({
    title: m.meta.page(title),
    description: plain(description),
    canonical: withSlash(canonical),
    found: true,
  });
  const at = (pattern: string) => matchPath(pattern, rest);

  if (at('/')) return { title: m.meta.title, description: m.meta.description, canonical: '/', found: true };
  if (at('/apparatus')) return page(m.catalog.title, m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length));
  const a = at('/apparatus/:id')?.params.id;
  if (a && isApparatusId(a)) return page(t.name(a), prose.apparatus[a].summary);
  if (at('/connections')) return page(m.connections.title, m.connections.lede(FAMILIES.length));
  const f = at('/connections/:id')?.params.id;
  if (f && getFamily(f as FamilyId)) return page(t.familyName(f as FamilyId), prose.families[f as FamilyId].summary, '/connections/');
  if (at('/setups')) return page(m.setups.title, m.setups.lede(SETUPS.length));
  const s = at('/setups/:id')?.params.id;
  if (s && getSetup(s)) return page(t.setupName(s), prose.setups[s]!.purpose);
  if (at('/safety')) return page(m.safety.title, prose.safety.intro);
  return { title: m.meta.page(m.notFound.title('page')), description: m.notFound.body, canonical: withSlash(rest), found: false };
}
