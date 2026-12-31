/**
 * Serves dist/ the way Cloudflare Pages will: _headers, _redirects, the trailing / added, a real 404.
 *
 *   bun run build && bun run pages
 *
 * The port comes from .env (PAGES_PORT; Bun reads .env and .env.local by itself). Wrangler is downloaded on the first run;
 * no Cloudflare account is needed.
 */
import { $ } from 'bun';

const port = Number(process.env.PAGES_PORT);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error(`PAGES_PORT in .env must be a port number, 1024–65535; it is "${process.env.PAGES_PORT ?? ''}".`);
await $`bunx wrangler@4 pages dev dist --ip 127.0.0.1 --port ${port} --compatibility-date 2026-01-01`;
