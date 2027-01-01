import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { bootScript } from './src/boot.ts';

/** Inlines the boot script (light / dark theme, chosen language) at the top of <head> on every page. */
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
 * After the build, runs three steps in turn with Bun (so that they read the TSX sources directly), with the resolved configuration:
 *   1. scripts/prerender.tsx: prerenders the HTML of every page in every language. That lets dist/ go on any
 *      static host: each URL has its own HTML file with its title, description and hreflang in the right language,
 *      and the page shows before the JavaScript has loaded.
 *   2. scripts/llms.ts: writes the atlas as Markdown for language models: llms.txt, llms-full.txt and the Markdown
 *      version of every page.
 *   3. scripts/pages-files.ts: writes dist/_headers and dist/_redirects for Cloudflare Pages. This step hashes the
 *      inline script of the pages just rendered for the Content-Security-Policy and reads which Markdown files exist,
 *      so it has to run last.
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
      for (const script of ['scripts/prerender.tsx', 'scripts/llms.ts', 'scripts/pages-files.ts']) {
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
        if (r.status !== 0) throw new Error(`Post-build step failed (${script}).`);
      }
    },
  };
}

/** Reads a port from .env; if it is missing or wrong, stops at once instead of silently using a default port. */
function port(env: Record<string, string>, name: string): number {
  const v = Number(env[name]);
  if (!Number.isInteger(v) || v < 1024 || v > 65535) throw new Error(`${name} in .env must be a port number, 1024–65535; it is "${env[name] ?? ''}".`);
  return v;
}

/** BASE_PATH always has a / at both ends: '' → '/', 'apparatus' → '/apparatus/'. */
const basePath = (v: string | undefined) => `/${(v ?? '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

export default defineConfig(({ mode }) => {
  // All run and deployment configuration lives in .env (with .env.local for overrides on your own machine).
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: basePath(env.BASE_PATH),
    plugins: [react(), boot(), afterBuild((env.SITE_URL ?? '').replace(/\/+$/, ''))],
    // The build manifest: the prerender step uses it to insert <link rel="modulepreload"> for the prose of each language.
    build: { manifest: true },
    server: { port: port(env, 'DEV_PORT'), strictPort: true },
    preview: { port: port(env, 'PREVIEW_PORT'), strictPort: true },
  };
});
