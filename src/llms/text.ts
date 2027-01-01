/**
 * The words that exist only in the Markdown files written for language models (llms.txt, llms-full.txt and the Markdown
 * version of each page): a few labels and the paragraphs that say what the atlas is. Everything else in those files is the
 * text of the site itself (src/content/<locale>/, src/i18n/messages/<locale>.ts).
 *
 * Kept out of the interface messages because the browser never shows them. English is the reference: the type is derived
 * from it, and a language without an entry here does not compile.
 */
import type { Locale } from '../i18n/locales.ts';

const en = {
  /** Label of the address of the page a Markdown file is the text of. */
  page: 'Page',
  specs: 'Typical specifications',
  sizes: 'Sizes',
  diagramNotes: 'Notes written on the diagram',
  portKinds: 'Kinds of port',
  /** The three paragraphs after the summary, in llms.txt and llms-full.txt. */
  about: (c: { items: number; groups: number; types: number; setups: number }) =>
    `Apparatus is a reference atlas of laboratory apparatus in three layers. Layer 1, apparatus: ${c.items} items in ${c.groups} groups, each with what it is for, how to use it step by step, variants, substitutes, cautions and its connection ports. Layer 2, connections: ${c.types} connection types that say which kinds of port fit which (ground-glass joints, tubing, stoppers, clamps, circuits…). Layer 3, setups: ${c.setups} example experiments assembled from the apparatus through those ports, each with its parts, principle, assembly order, procedure, safety notes and common mistakes.`,
  derived:
    'What fits what is not written by hand: the lists "fits" under each port and the connection table of each setup are derived from the declared ports and the fitting table, and checked by tests. The drawings on the site are schematic, not to scale.',
  trust: (note: string) => `${note} Where this text and a safety data sheet or local rule disagree, the data sheet and the rule are right.`,
  addresses: (example: { here: string; there: string; other: string; markdown: string }) =>
    `English is at the root of the site and Vietnamese under /vi, with the same addresses (${example.here} ↔ ${example.there}). Every page has a Markdown version at the address of the page followed by ${example.markdown}; the links below point to those. When you cite a page, give its address without that ending.`,
  licence: (c: { site: string; repo: string }) => `Text: CC BY 4.0, credit "Apparatus, p10node" with a link to ${c.site}. Code and drawings: MIT. Source: ${c.repo}`,
  fullFile: 'The whole atlas in one Markdown file',
  indexFile: 'A list of the pages, one line each',
  fullTitle: 'the whole atlas',
  sections: 'Sections',
  /** llms.txt gives this heading a meaning (links that may be skipped for a short context): it stays in English in every language. */
  optional: 'Optional',
  edition: (language: string) => `Apparatus in ${language}`,
  editionNote: 'the same atlas, page for page',
  source: 'Source code and text',
  sourceNote: 'the structure as TypeScript data, the text of every language, the drawings and the site',
  sitemap: 'Sitemap',
  sitemapNote: 'every page in every language',
  /** The last lines of the Markdown version of a page. */
  credit: (c: { site: string }) => `Text from Apparatus (${c.site}), p10node, CC BY 4.0.`,
};

export type LlmsText = typeof en;

const vi: LlmsText = {
  page: 'Trang',
  specs: 'Thông số thường gặp',
  sizes: 'Kích cỡ',
  diagramNotes: 'Ghi chú viết trên sơ đồ',
  portKinds: 'Các loại cổng',
  about: (c) =>
    `Apparatus là atlas tra cứu dụng cụ thí nghiệm, gồm ba tầng. Tầng 1, dụng cụ: ${c.items} dụng cụ thuộc ${c.groups} nhóm, mỗi dụng cụ có công dụng, cách dùng từng bước, biến thể, phương án thay thế, lưu ý và các cổng nối. Tầng 2, kiểu nối: ${c.types} kiểu nối cho biết loại cổng nào ghép với loại cổng nào (khớp nhám, ống mềm, nút, kẹp, mạch điện…). Tầng 3, bộ lắp: ${c.setups} thí nghiệm mẫu ghép từ các dụng cụ qua những cổng đó, mỗi bộ có các bộ phận, nguyên lý, thứ tự lắp, cách tiến hành, lưu ý an toàn và lỗi thường gặp.`,
  derived:
    'Việc gì ghép được với gì không được liệt kê tay: danh sách dụng cụ ghép được dưới mỗi cổng và bảng mối nối của mỗi bộ lắp được suy ra từ các cổng đã khai báo và bảng ghép, có test kiểm tra. Hình vẽ trên trang là hình sơ đồ, không theo tỉ lệ.',
  trust: (note) => `${note} Khi nội dung ở đây khác với phiếu an toàn hóa chất hoặc quy định tại chỗ thì phiếu an toàn và quy định đó mới đúng.`,
  addresses: (example) =>
    `Tiếng Việt nằm dưới /vi, tiếng Anh ở gốc trang, địa chỉ giống nhau (${example.here} ↔ ${example.there}). Mỗi trang có một bản Markdown ở địa chỉ của trang thêm ${example.markdown} phía sau; các liên kết dưới đây trỏ tới những bản đó. Khi trích dẫn một trang, hãy ghi địa chỉ không có phần đuôi ấy.`,
  licence: (c) => `Nội dung: CC BY 4.0, ghi nguồn "Apparatus, p10node" kèm liên kết tới ${c.site}. Mã nguồn và hình vẽ: MIT. Mã nguồn: ${c.repo}`,
  fullFile: 'Toàn bộ atlas trong một file Markdown',
  indexFile: 'Danh sách các trang, mỗi trang một dòng',
  fullTitle: 'toàn bộ atlas',
  sections: 'Các phần',
  optional: 'Optional',
  edition: (language) => `Apparatus bằng ${language}`,
  editionNote: 'cùng atlas đó, trang nào có trang nấy',
  source: 'Mã nguồn và nội dung',
  sourceNote: 'cấu trúc dưới dạng dữ liệu TypeScript, nội dung của mọi ngôn ngữ, hình vẽ và trang web',
  sitemap: 'Sitemap',
  sitemapNote: 'mọi trang ở mọi ngôn ngữ',
  credit: (c) => `Nội dung từ Apparatus (${c.site}), p10node, CC BY 4.0.`,
};

export const LLMS_TEXT: Record<Locale, LlmsText> = { en, vi };
