/**
 * Ghi hai tệp mà Cloudflare Pages đọc ở gốc thư mục triển khai. Chạy sau bước dựng sẵn HTML
 * (plugin apparatus:after-build trong vite.config.ts gọi tệp này, cùng cấu hình với scripts/prerender.tsx).
 *
 *   dist/_headers    tiêu đề bảo mật, Content-Security-Policy và bộ nhớ đệm cho mọi phản hồi tĩnh
 *   dist/_redirects  /en/… (cách viết thừa của ngôn ngữ mặc định) → đường dẫn không tiền tố, bằng 301 thật
 *
 * Mỗi trang có đúng một <script> nhúng: src/boot.ts, đặt nền sáng / tối trước lần vẽ đầu. CSP cho phép nó
 * bằng sha256 thay vì 'unsafe-inline'. Mã băm lấy từ chính các trang vừa dựng, không chép tay, nên sửa đoạn
 * script đó không thể để lại một mã băm cũ làm nền tối lặng lẽ hỏng.
 *
 * Máy chủ tĩnh khác bỏ qua hai tệp này; ở đó muốn có cùng tiêu đề thì chép nội dung _headers sang cấu hình của nó.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Glob } from 'bun';
import { DEFAULT_LOCALE } from '../src/i18n/locales.ts';

const OUT = process.env.PRERENDER_OUT ?? 'dist';
/** Thư mục gốc khi triển khai, bỏ / ở cuối: '' khi BASE_PATH=/, '/apparatus' khi BASE_PATH=/apparatus/. */
const ROOT = (process.env.PRERENDER_BASE ?? '/').replace(/\/+$/, '');
if (!existsSync(join(OUT, '404.html'))) throw new Error(`pages-files: thiếu ${join(OUT, '404.html')}; bước dựng sẵn HTML chưa chạy. Chạy: bun run build`);

// ── _headers ───────────────────────────────────────────────────────────

// Chỉ tính script nhúng chạy được: script có src đã thuộc 'self', còn khối dữ liệu JSON không phải mã nên
// CSP không xét. Trình duyệt băm đúng phần chữ của thẻ như máy chủ gửi về, nên ở đây không cắt gọt gì.
const hashes = new Set<string>();
for (const file of new Glob('**/*.html').scanSync({ cwd: OUT })) {
  const html = readFileSync(join(OUT, file), 'utf8');
  for (const [, attrs = '', body = ''] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
}
if (!hashes.size) throw new Error('pages-files: không thấy script nhúng nào trong HTML đã dựng (src/boot.ts phải có mặt ở mọi trang).');

/**
 * Mọi thứ trang được phép tải:
 *
 *   script-src   gói JS của trang (gồm chunk văn bản của từng ngôn ngữ) và đoạn script nhúng ở trên.
 *   style-src    stylesheet của trang. React đặt style qua CSSOM, thứ CSP không chặn, nên không cần
 *                'unsafe-inline'; HTML dựng sẵn không có thuộc tính style nào.
 *   img-src      chỉ tệp của trang (favicon). Hình dụng cụ là SVG vẽ thẳng trong trang, không phải ảnh.
 *   font-src     phông tự lưu (fontsource); data: cho các tập con nhỏ mà Vite có thể nhúng vào CSS.
 *   connect-src  chỉ chính trang. Không gọi API ngoài nào.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "img-src 'self'",
  "font-src 'self' data:",
  "style-src 'self'",
  ['script-src', "'self'", ...hashes].join(' '),
  "connect-src 'self'",
].join('; ');

// Trang không dùng tính năng nào dưới đây: tắt cho trang và cho mọi thứ nó nhúng.
const permissions =
  'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=()';

// Pages nối giá trị của cùng một tiêu đề do hai luật khớp đặt ra bằng dấu phẩy, nên Cache-Control chỉ đặt cho
// /assets/*. HTML giữ mặc định của Pages (max-age=0, must-revalidate): trang gọi tên các tệp có mã băm, nên
// phải hỏi lại máy chủ ở mỗi lần mở.
const headers = `# Do scripts/pages-files.ts ghi lúc build. Không sửa tay: sửa script rồi build lại.

${ROOT}/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: ${permissions}
  Content-Security-Policy: ${csp}

# Vite gắn mã băm nội dung vào tên mọi tệp dưới /assets/ (JS, CSS, phông, văn bản từng ngôn ngữ):
# nội dung mới là URL mới, nên giữ được một năm.
${ROOT}/assets/*
  Cache-Control: public, max-age=31536000, immutable

# Các địa chỉ *.pages.dev là bản sao của tên miền chính: không cho máy tìm kiếm lập chỉ mục.
https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
`;

// Giới hạn của Pages: mỗi dòng trong _headers dài tối đa 2000 ký tự.
const long = headers.split('\n').find((line) => line.length > 2000);
if (long) throw new Error(`pages-files: một dòng dài ${long.length} ký tự, Cloudflare Pages nhận tối đa 2000: ${long.slice(0, 80)}…`);

writeFileSync(join(OUT, '_headers'), headers);

// ── _redirects ─────────────────────────────────────────────────────────

// Ngôn ngữ mặc định không có tiền tố, nên /en/… là địa chỉ thứ hai của cùng một trang. Trong trình duyệt,
// StripDefault (src/App.tsx) đã chuyển về địa chỉ chuẩn; ở đây máy chủ trả 301 thật, để máy tìm kiếm và
// liên kết cũ không dừng ở một trang 404.
const redirects = [
  '# Do scripts/pages-files.ts ghi lúc build. Tiền tố thừa của ngôn ngữ mặc định → địa chỉ chuẩn.',
  `${ROOT}/${DEFAULT_LOCALE} ${ROOT}/ 301`,
  `${ROOT}/${DEFAULT_LOCALE}/* ${ROOT}/:splat 301`,
  '',
].join('\n');
writeFileSync(join(OUT, '_redirects'), redirects);

console.log(`pages-files: _headers (${hashes.size} mã băm script nhúng trong CSP), _redirects (${redirects.split('\n').length - 2} luật).`);
