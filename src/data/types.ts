/**
 * Mô hình dữ liệu của Apparatus.
 *
 * Ba tầng, từ nhỏ đến lớn:
 *   1. Dụng cụ (Apparatus)   — "nguyên tử": một món đồ, có các CỔNG (port) để nối với món khác.
 *   2. Kiểu nối (Family)     — "liên kết": luật ghép giữa hai loại cổng (khớp nhám, ống mềm, nút, kẹp...).
 *   3. Bộ lắp (Setup)        — "phân tử": nhiều dụng cụ nối với nhau thành một hệ thí nghiệm.
 *
 * Cấu trúc (id, cổng, kết nối) tách hẳn khỏi phần chữ (src/content/<locale>) để:
 *   - kiểm tra tự động được (tests/unit/integrity.test.ts),
 *   - thêm ngôn ngữ mới mà không đụng tới cấu trúc.
 */

export type Domain = 'chemistry' | 'physics' | 'biology' | 'general';

export type Category =
  | 'container' // Bình chứa & phản ứng
  | 'volumetric' // Đo thể tích
  | 'separation' // Lọc, chiết, chưng cất
  | 'joint' // Khớp nối & phụ kiện
  | 'gas' // Điều chế & xử lý khí
  | 'heating' // Gia nhiệt
  | 'support' // Giá đỡ & kẹp
  | 'tool' // Dụng cụ thao tác
  | 'measurement' // Đo lường
  | 'electricity' // Điện & từ
  | 'mechanics' // Cơ học
  | 'optics' // Quang học
  | 'thermal' // Nhiệt & âm
  | 'biology' // Sinh học & hiển vi
  | 'equipment' // Thiết bị máy
  | 'safety'; // An toàn

/**
 * Loại cổng. Hai cổng nối được với nhau khi cặp (loại A, loại B) nằm trong bảng MATES
 * (src/data/connections.ts). Đây là "ngữ pháp" của mọi phép lắp ghép.
 */
export type PortKind =
  // Khớp nhám (ground-glass joint)
  | 'joint-cone' // khớp dương (côn, đực)
  | 'joint-socket' // khớp âm (ổ, cái)
  // Ống mềm
  | 'hose-barb' // đầu khấc (ô-liu) để lồng ống mềm
  | 'tube-end' // đầu ống thủy tinh trơn
  | 'tubing' // đầu ống cao su / silicone
  // Nút
  | 'neck' // cổ trơn (nhận nút, cũng là miệng rót)
  | 'stopper' // thân nút cao su / bấc
  | 'bore' // lỗ xuyên nút
  | 'stem' // thân ống / cuống xuyên qua lỗ nút
  // Rót & nhúng (không kín)
  | 'mouth' // miệng hở
  | 'outlet' // mỏ rót, đầu nhỏ giọt, cuống phễu
  | 'probe' // đầu dò nhúng vào chất lỏng
  // Giá & kẹp
  | 'rod' // trụ giá
  | 'boss' // khớp nối chữ thập bắt vào trụ
  | 'jaw' // càng kẹp
  | 'grip' // vùng được phép kẹp trên dụng cụ
  // Đỡ & nung
  | 'base' // đáy dụng cụ
  | 'surface' // mặt đỡ
  | 'heat-source' // ngọn lửa / nguồn nhiệt
  | 'heat-target' // vị trí nhận nhiệt
  // Điện
  | 'terminal' // cọc đấu / ổ cắm 4 mm
  | 'lead' // đầu dây (chốt chuối, kẹp cá sấu)
  // Quang
  | 'rail' // ray băng quang học
  | 'rider' // con trượt
  // Treo
  | 'hook' // móc
  | 'eye' // khuyên / vòng treo
  // Hiển vi
  | 'stage' // bàn soi
  | 'slide'; // tiêu bản

export type FamilyId =
  | 'ground-joint'
  | 'hose'
  | 'stopper'
  | 'pour'
  | 'clamp'
  | 'support'
  | 'electrical'
  | 'optical'
  | 'hanging'
  | 'microscopy';

export interface Port {
  /** Trùng với tên anchor trong glyph của dụng cụ. */
  id: string;
  kind: PortKind;
  /** Cỡ, ví dụ '24/29' cho khớp nhám. Hai cổng đều có cỡ thì cỡ phải bằng nhau. */
  size?: string;
  /**
   * Lớp tương thích: phân biệt các cổng cùng loại nhưng không dùng lẫn cho nhau
   * (nhánh nước làm mát với nhánh dẫn khí; càng kẹp ống nghiệm với thân sinh hàn).
   * Hai cổng đều khai lớp thì lớp phải trùng nhau; cổng không khai lớp là cổng vạn năng.
   */
  fit?: Fit;
}

export type Fit =
  | 'coolant' // nước làm mát
  | 'gas' // đường khí và chân không
  | 'fuel' // khí đốt
  | 'pipette' // đầu hút của pipet
  | 'neck' // cổ bình
  | 'tube' // thân ống: buret, cột, sinh hàn
  | 'test-tube' // ống nghiệm
  | 'crucible' // chén nung
  | 'flat' // đáy phẳng và mặt đỡ phẳng
  | 'round' // đáy tròn và chỗ đỡ lõm (bếp bọc, vòng đỡ bình cầu)
  | 'ring' // thân phễu tựa lên vòng đỡ
  | 'track'; // bánh xe trên máng

/** Phần cấu trúc của một dụng cụ. Không có chữ: tên, nhãn cổng và mô tả nằm ở src/content/<locale>/. */
export interface ApparatusDef {
  domains: Domain[];
  category: Category;
  ports: Port[];
}

// ───────────────────────────── Bộ lắp (Setup) ─────────────────────────────

/** Tham số hình vẽ tùy chọn của glyph. */
export interface GlyphProps {
  /** Mức chất lỏng 0..1. */
  level?: number;
  /** Tông màu chất lỏng. */
  tone?: 'water' | 'amber' | 'pink' | 'green' | 'violet' | 'brown' | 'clear';
  /** Bật lửa / bật đèn / đang hoạt động. */
  on?: boolean;
  /** Biến thể hình vẽ, tùy glyph. */
  variant?: string;
}

/** Tham chiếu tới một anchor: 'khóaBộPhận.tênAnchor'. */
export type Ref = `${string}.${string}`;

export interface SetupPart {
  /** Khóa duy nhất trong sơ đồ. */
  key: string;
  apparatus: string;
  /** Đặt tự do: tọa độ góc trên-trái của glyph trong hệ tọa độ sơ đồ. */
  at?: [number, number];
  /** Góc quay (độ, chiều kim đồng hồ) khi đặt tự do. */
  rot?: number;
  /** Lật gương theo phương ngang. */
  flip?: boolean;
  /**
   * Nối cứng: đặt bộ phận sao cho anchor `port` trùng anchor đích `to` và hai hướng đối nhau.
   * `gap` lùi ra dọc hướng đích; `slide` trượt vuông góc với hướng đích.
   */
  attach?: { port: string; to: Ref; gap?: number; slide?: number; turn?: number };
  props?: GlyphProps;
  /** Vai trò của bộ phận trong bộ lắp này. Điền từ bản ngôn ngữ (localizeDiagram), không viết trong cấu trúc. */
  role?: string;
  /** Dời nhãn số so với vị trí mặc định. */
  tag?: [number, number];
  /** Không đánh số, không đưa vào chú giải (chi tiết phụ). */
  silent?: boolean;
}

/**
 * Đầu mối nối: một cổng ("khóa.cổng"), hoặc một điểm tự do trên sơ đồ.
 * Điểm tự do có thể khai `port` để nói nó đại diện cho cổng nào về mặt lắp ghép
 * (ví dụ đầu dây treo buộc vào trụ giá qua kẹp): hình vẽ dùng `at`, bảng mối nối dùng `port`.
 */
export type LinkEnd = Ref | { at: [number, number]; dir?: number; port?: Ref };

export interface SetupLink {
  kind: 'hose' | 'wire' | 'clamp' | 'ring' | 'string' | 'ray';
  from: LinkEnd;
  to: LinkEnd;
  /** Điểm trung gian (tọa độ sơ đồ). */
  via?: [number, number][];
  /** Dây điện: 'u' đi vòng theo hướng cọc với độ sâu `depth`; 'hv'/'vh' bẻ góc vuông. */
  route?: 'u' | 'hv' | 'vh' | 'straight';
  depth?: number;
  tone?: 'red' | 'black' | 'blue' | 'accent';
  /** Dụng cụ mà đường nối này đại diện (mặc định theo kind). */
  apparatus?: string;
  /** Ghi chú hiển thị trong bảng kết nối. Điền từ bản ngôn ngữ. */
  note?: string;
  dashed?: boolean;
  /** Chấm nối (mối nối chữ T giữa các dây), tọa độ sơ đồ. */
  dots?: [number, number][];
}

export interface SetupNote {
  at: [number, number];
  /** Chữ của ghi chú. Điền từ bản ngôn ngữ theo thứ tự ghi chú trong sơ đồ. */
  text?: string;
  align?: 'start' | 'middle' | 'end';
  /** Vẽ mũi tên từ nhãn tới điểm này. */
  arrowTo?: [number, number];
}

export interface Diagram {
  parts: SetupPart[];
  links?: SetupLink[];
  notes?: SetupNote[];
  /** Vẽ mặt bàn tại tung độ này. */
  bench?: number;
}

/** Phần cấu trúc của một bộ lắp. Chữ nằm ở src/content/<locale>/setups.ts. */
export interface SetupDef {
  id: string;
  domains: Domain[];
  level: 1 | 2 | 3;
  diagram: Diagram;
  related?: string[];
}

/** Kiểu nối: một họ luật ghép giữa các loại cổng. Phần cấu trúc chỉ là sơ đồ minh họa. */
export interface FamilyDef {
  id: FamilyId;
  demo: Diagram;
}
