/**
 * Chạy dist/ đúng như Cloudflare Pages sẽ chạy: _headers, _redirects, tự thêm / ở cuối, 404 thật.
 *
 *   bun run build && bun run pages
 *
 * Cổng lấy từ .env (PAGES_PORT; Bun tự đọc .env và .env.local). Wrangler được tải về ở lần chạy đầu;
 * không cần tài khoản Cloudflare.
 */
import { $ } from 'bun';

const port = Number(process.env.PAGES_PORT);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error(`PAGES_PORT trong .env phải là số cổng 1024–65535, đang là "${process.env.PAGES_PORT ?? ''}".`);
await $`bunx wrangler@4 pages dev dist --ip 127.0.0.1 --port ${port} --compatibility-date 2026-01-01`;
