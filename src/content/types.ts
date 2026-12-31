/**
 * Kiểu dữ liệu của các bộ văn bản theo ngôn ngữ (src/content/<locale>/).
 *
 * Cấu trúc (id, cổng, sơ đồ) nằm ở src/data và không chứa chữ. Mọi chữ hiển thị nằm ở đây,
 * mỗi ngôn ngữ một thư mục cùng hình dạng. Thêm một ngôn ngữ = thêm một thư mục và đăng ký
 * trong src/i18n/locales.ts; tests/unit/i18n.test.ts kiểm tra thư mục mới có đủ và khớp với bản gốc.
 *
 * Chia hai phần:
 *   - names.ts (nạp ngay, mọi ngôn ngữ): tên dụng cụ, tên khác, nhãn cổng, tên bộ lắp, tên kiểu nối.
 *     Nhỏ, và cần cho tìm kiếm chéo ngôn ngữ (gõ "condenser" khi đang xem tiếng Việt vẫn ra).
 *   - phần còn lại (nạp khi cần, chỉ ngôn ngữ đang dùng): mô tả, cách dùng, lưu ý, bộ lắp, an toàn.
 */
import type { ApparatusId } from '../data/apparatus/index.ts';
import type { FamilyId } from '../data/types.ts';

export interface ApparatusText {
  /** 1–2 câu: nó là gì, dùng để làm gì. */
  summary: string;
  /** Công dụng phổ biến. */
  uses: string[];
  /** Các bước dùng đúng cách. */
  howTo: string[];
  /** Biến thể, loại, cỡ. */
  variants?: { name: string; note: string }[];
  /** Cách dùng khác, cách thay thế khi không có dụng cụ này. */
  alternatives?: string[];
  /** Lưu ý an toàn và sai lầm thường gặp. */
  cautions: string[];
  tips?: string[];
  /** Thông số điển hình. */
  specs?: { label: string; value: string }[];
  /** Hay dùng chung với dụng cụ nào, vì sao. `id` là cấu trúc: giống nhau ở mọi ngôn ngữ. */
  pairsWith?: { id: string; why: string }[];
}

/** Một tệp nhóm dụng cụ (containers, separation...). Gộp lại phải đủ mọi id. */
export type ApparatusTexts = Partial<Record<ApparatusId, ApparatusText>>;

export interface NameEntry {
  name: string;
  /** Tên gọi khác, dùng cho tìm kiếm. */
  aliases?: string[];
  /** Nhãn cổng, theo id cổng trong registry. */
  ports: Record<string, string>;
}

export interface Names {
  apparatus: Record<ApparatusId, NameEntry>;
  setups: Record<string, string>;
  families: Record<FamilyId, string>;
}

/** Chữ gắn lên một sơ đồ: vai trò từng bộ phận, ghi chú (theo thứ tự trong sơ đồ), ghi chú mối nối (theo chỉ số). */
export interface DiagramText {
  roles?: Record<string, string>;
  notes?: string[];
  links?: Record<string, string>;
}

export interface SetupText extends DiagramText {
  purpose: string;
  principle: string;
  assembly: string[];
  procedure: string[];
  variations?: { name: string; note: string }[];
  cautions: string[];
  mistakes?: string[];
}

export interface FamilyText extends DiagramText {
  summary: string;
  howTo: string[];
  dos: string[];
  donts: string[];
  sizes?: { label: string; value: string }[];
}

export type HazardId = 'glass' | 'heat' | 'chemicals' | 'gas' | 'electricity' | 'light' | 'biology';

export interface SafetyText {
  intro: string;
  /** Lời nhắc tài liệu tham khảo. */
  disclaimer: string;
  /** Số khẩn cấp, theo vùng mà bản ngôn ngữ này hướng tới. */
  emergency: string;
  before: string[];
  after: string[];
  hazards: Record<HazardId, { title: string; rules: string[] }>;
  incidents: { title: string; doNow: string[]; never: string[] }[];
}

/** Phần văn bản nạp theo ngôn ngữ. */
export interface Prose {
  apparatus: Record<ApparatusId, ApparatusText>;
  setups: Record<string, SetupText>;
  families: Record<FamilyId, FamilyText>;
  safety: SafetyText;
}
