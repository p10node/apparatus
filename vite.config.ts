import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { bootScript } from './src/boot.ts';

/** Nhúng script khởi động (giao diện sáng / tối, ngôn ngữ đã chọn) vào đầu <head> của mọi trang. */
function boot(): Plugin {
  let base = '/';
  return {
    name: 'apparatus:boot',
    configResolved(c) {
      base = c.base;
    },
    transformIndexHtml: {
      order: 'pre',
      handler: () => [{ tag: 'script', children: bootScript(base), injectTo: 'head-prepend' }],
    },
  };
}

/**
 * Sau khi build xong, chạy lần lượt hai bước bằng Bun (để đọc thẳng mã nguồn TSX), với cấu hình đã phân giải:
 *   1. scripts/prerender.tsx: dựng sẵn HTML cho mọi trang của mọi ngôn ngữ. Nhờ vậy dist/ đặt được lên bất kỳ
 *      máy chủ tĩnh nào, mỗi URL có tệp HTML riêng với tiêu đề, mô tả, hreflang đúng ngôn ngữ, và trang hiện ra
 *      trước khi JavaScript tải xong.
 *   2. scripts/pages-files.ts: ghi dist/_headers và dist/_redirects cho Cloudflare Pages. Bước này băm đoạn
 *      script nhúng trong các trang vừa dựng để đưa vào Content-Security-Policy, nên phải chạy sau bước 1.
 */
function afterBuild(siteUrl: string): Plugin {
  let cfg: ResolvedConfig;
  return {
    name: 'apparatus:after-build',
    apply: 'build',
    configResolved(c) {
      cfg = c;
    },
    closeBundle() {
      for (const script of ['scripts/prerender.tsx', 'scripts/pages-files.ts']) {
        const r = spawnSync('bun', [script], {
          cwd: cfg.root,
          stdio: 'inherit',
          env: {
            ...process.env,
            NODE_ENV: 'production',
            PRERENDER_OUT: resolve(cfg.root, cfg.build.outDir),
            PRERENDER_BASE: cfg.base,
            SITE_URL: siteUrl,
          },
        });
        if (r.status !== 0) throw new Error(`Bước sau build thất bại (${script}).`);
      }
    },
  };
}

/** Đọc một cổng từ .env; thiếu hoặc sai thì dừng ngay thay vì lặng lẽ dùng cổng mặc định. */
function port(env: Record<string, string>, name: string): number {
  const v = Number(env[name]);
  if (!Number.isInteger(v) || v < 1024 || v > 65535) throw new Error(`${name} trong .env phải là số cổng 1024–65535, đang là "${env[name] ?? ''}".`);
  return v;
}

/** BASE_PATH luôn có / ở hai đầu: '' → '/', 'apparatus' → '/apparatus/'. */
const basePath = (v: string | undefined) => `/${(v ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

export default defineConfig(({ mode }) => {
  // Mọi cấu hình chạy và triển khai nằm ở .env (và .env.local để ghi đè trên máy mình).
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: basePath(env.BASE_PATH),
    plugins: [react(), boot(), afterBuild((env.SITE_URL ?? '').replace(/\/+$/, ''))],
    // Bảng tên tệp sau build: bước dựng sẵn dùng để chèn <link rel="modulepreload"> cho văn bản của từng ngôn ngữ.
    build: { manifest: true },
    server: { port: port(env, 'DEV_PORT'), strictPort: true },
    preview: { port: port(env, 'PREVIEW_PORT'), strictPort: true },
  };
});
