/**
 * Shared by the browser tests: the built site, served the way Cloudflare Pages serves it, and one browser.
 *
 * The server sends the headers of dist/_headers, rule by rule, so the tests run under the very Content-Security-Policy of the
 * real site, and applies the rules of dist/_redirects. The port is assigned by the operating system. The browser: see launch() below.
 *
 * Needs a build at the root of the domain (BASE_PATH=/), like the one deployed to Pages.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { type Browser, type BrowserContextOptions, chromium, type Page } from 'playwright-core';

const DIST = join(import.meta.dir, '../../dist');
if (!existsSync(join(DIST, '_headers'))) throw new Error('browser tests: dist/_headers is missing, run `bun run build` first');

/**
 * The rules of dist/_headers: a path pattern on a line of its own, then its headers, indented. In a pattern, * stands for
 * anything and :name for one folder or file name; both may be used in the value of a header. Rules for another host
 * (the *.pages.dev addresses) do not apply here.
 */
const rules: { pattern: RegExp; headers: [string, string][] }[] = [];
for (const line of readFileSync(join(DIST, '_headers'), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (!line.startsWith(' ')) {
    const source = line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '(?<splat>.*)').replace(/:([A-Za-z]\w*)/g, '(?<$1>[^/]+)');
    rules.push({ pattern: line.startsWith('/') ? new RegExp(`^${source}$`) : /(?!)/, headers: [] });
  } else {
    const at = line.indexOf(':');
    rules.at(-1)?.headers.push([line.slice(0, at).trim(), line.slice(at + 1).trim()]);
  }
}

/** The headers of a response, the way Pages builds them: every rule that matches adds its own, and the same header twice is joined with a comma. */
function headersFor(pathname: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const rule of rules) {
    const found = rule.pattern.exec(pathname);
    if (!found) continue;
    for (const [name, raw] of rule.headers) {
      const value = raw.replace(/:([A-Za-z]\w*)/g, (whole, key: string) => found.groups?.[key] ?? whole);
      out[name] = out[name] ? `${out[name]}, ${value}` : value;
    }
  }
  return out;
}
if (!headersFor('/')['Content-Security-Policy']) throw new Error('browser tests: dist/_headers has no Content-Security-Policy for "/*" (the build must use BASE_PATH=/)');

/** The rules of dist/_redirects: "<from> <to> <code>"; <from> may end in /* and <to> may use :splat. */
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8')
  .split('\n')
  .filter((line) => line.trim() && !line.startsWith('#'))
  .map((line) => {
    const [from = '', to = '', status = '302'] = line.trim().split(/\s+/);
    return { from, to, status: Number(status) };
  });

function redirected(pathname: string): { to: string; status: number } | undefined {
  for (const { from, to, status } of redirects) {
    if (from.endsWith('/*')) {
      const prefix = from.slice(0, -1);
      if (pathname.startsWith(prefix)) return { to: to.replace(':splat', pathname.slice(prefix.length)), status };
    } else if (pathname === from || pathname === `${from}/`) return { to, status };
  }
  return undefined;
}

const isFile = (f: string) => existsSync(f) && statSync(f).isFile();

/**
 * The order Pages follows: redirect rules, then a file of that exact name, then /x/ → x/index.html, /x → 308 to /x/,
 * and otherwise the nearest 404.html with status 404.
 */
function respond(req: Request): Response {
  const { pathname, search } = new URL(req.url);
  const headers = headersFor(pathname);
  const moved = redirected(pathname);
  if (moved) return new Response(null, { status: moved.status, headers: { ...headers, Location: `${moved.to}${search}` } });
  const exact = join(DIST, pathname);
  if (isFile(exact)) return new Response(Bun.file(exact), { headers });
  if (pathname.endsWith('/') && isFile(join(exact, 'index.html'))) return new Response(Bun.file(join(exact, 'index.html')), { headers });
  if (isFile(join(exact, 'index.html'))) return new Response(null, { status: 308, headers: { ...headers, Location: `${pathname}/${search}` } });
  let folder = dirname(exact);
  while (folder.length > DIST.length && !isFile(join(folder, '404.html'))) folder = dirname(folder);
  return new Response(Bun.file(join(folder, '404.html')), { status: 404, headers });
}

/**
 * The browser for the tests, in order: CHROME_PATH if it is set; the Chrome installed on the machine (a laptop, a CI runner);
 * failing that, the Chromium that Playwright downloads (`bunx playwright-core install chromium`).
 */
async function launch(): Promise<Browser> {
  const executablePath = process.env.CHROME_PATH;
  if (executablePath) return chromium.launch({ executablePath });
  try {
    return await chromium.launch({ channel: 'chrome' });
  } catch (noChrome) {
    try {
      return await chromium.launch();
    } catch {
      const why = String((noChrome as Error).message).split('\n')[0];
      throw new Error(`browser tests: no browser could be started (${why}). Install Google Chrome, or run \`bunx playwright-core install chromium\`, or set CHROME_PATH.`);
    }
  }
}

export class Site {
  private constructor(
    private readonly server: Bun.Server<undefined>,
    private readonly browser: Browser,
  ) {}

  static async start(): Promise<Site> {
    const server = Bun.serve({ hostname: '127.0.0.1', port: 0, fetch: respond });
    try {
      return new Site(server, await launch());
    } catch (e) {
      await server.stop(true);
      throw e;
    }
  }

  async stop() {
    // Chrome can take many seconds to close by itself; playwright cleans up the rest when the tests exit.
    await Promise.race([this.browser.close(), Bun.sleep(2000)]);
    await this.server.stop(true);
  }

  url = (path: string) => new URL(path, this.server.url).href;

  /** The path (with ?query) the tab is at, after every redirect. */
  at = (page: Page) => {
    const { pathname, search } = new URL(page.url());
    return `${pathname}${search}`;
  };

  /** Runs one test in its own tab (its own memory and localStorage), then closes it. */
  async tab(run: (page: Page) => Promise<void>, options: BrowserContextOptions = {}) {
    const context = await this.browser.newContext({ viewport: { width: 1280, height: 850 }, ...options });
    try {
      await run(await context.newPage());
    } finally {
      await context.close();
    }
  }

  /** Opens an address and waits for the app to take over the page. Returns the status of the last response (after redirects). */
  async open(page: Page, path: string): Promise<number | undefined> {
    const response = await page.goto(this.url(path));
    await started(page);
    return response?.status();
  }
}

/** The app has rendered or hydrated: React marks the element it mounts on, and the loading screen of the prose is gone. */
export const started = (page: Page) =>
  page.waitForFunction(() => {
    const root = document.getElementById('root');
    return !!root && Object.keys(root).some((k) => k.startsWith('__reactContainer')) && !root.querySelector('.boot');
  });

/** Records every error and warning the page emits (including CSP violations and hydration mismatches): a healthy page says nothing. */
export function listen(page: Page): string[] {
  const said: string[] = [];
  page.on('pageerror', (e) => said.push(e.message));
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) said.push(m.text());
  });
  return said;
}
