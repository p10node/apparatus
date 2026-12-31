/**
 * Phần dùng chung của các test trình duyệt: trang đã build, phục vụ theo cách Cloudflare Pages phục vụ, và một trình duyệt.
 *
 * Máy chủ gửi các tiêu đề của dist/_headers, nên test chạy dưới đúng Content-Security-Policy của trang thật, và
 * áp các luật của dist/_redirects. Cổng do hệ điều hành cấp. Trình duyệt: xem launch() bên dưới.
 *
 * Cần bản build ở gốc tên miền (BASE_PATH=/), như bản triển khai lên Pages.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { type Browser, type BrowserContextOptions, chromium, type Page } from 'playwright-core';

const DIST = join(import.meta.dir, '../../dist');
if (!existsSync(join(DIST, '_headers'))) throw new Error('test trình duyệt: thiếu dist/_headers, chạy `bun run build` trước');

/** Các tiêu đề dist/_headers đặt cho mọi địa chỉ: những dòng thụt vào dưới luật "/*". */
const headers: Record<string, string> = {};
for (const line of (readFileSync(join(DIST, '_headers'), 'utf8').split('\n/*\n')[1] ?? '').split('\n')) {
  if (!line.startsWith('  ')) break;
  const at = line.indexOf(':');
  headers[line.slice(0, at).trim()] = line.slice(at + 1).trim();
}
if (!headers['Content-Security-Policy']) throw new Error('test trình duyệt: dist/_headers không có Content-Security-Policy cho "/*" (bản build phải dùng BASE_PATH=/)');

/** Các luật của dist/_redirects: "<từ> <tới> <mã>", <từ> có thể kết thúc bằng /* và <tới> dùng :splat. */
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
 * Thứ tự của Pages: luật chuyển hướng, rồi tệp đúng tên, rồi /x/ → x/index.html, /x → 308 sang /x/,
 * còn lại là 404.html gần nhất với mã 404.
 */
function respond(req: Request): Response {
  const { pathname, search } = new URL(req.url);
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
 * Trình duyệt cho test, theo thứ tự: CHROME_PATH nếu có đặt; Chrome cài sẵn trên máy (máy cá nhân, runner của CI);
 * không có thì Chromium do Playwright tải về (`bunx playwright-core install chromium`).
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
      throw new Error(`test trình duyệt: không có trình duyệt nào chạy được (${why}). Cài Google Chrome, hoặc chạy \`bunx playwright-core install chromium\`, hoặc đặt CHROME_PATH.`);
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
    // Chrome có khi mất nhiều giây mới tự đóng; phần còn lại playwright dọn khi test thoát.
    await Promise.race([this.browser.close(), Bun.sleep(2000)]);
    await this.server.stop(true);
  }

  url = (path: string) => new URL(path, this.server.url).href;

  /** Đường dẫn (kèm ?query) mà thẻ đang ở, sau mọi chuyển hướng. */
  at = (page: Page) => {
    const { pathname, search } = new URL(page.url());
    return `${pathname}${search}`;
  };

  /** Chạy một test trong thẻ riêng (bộ nhớ, localStorage riêng) rồi đóng. */
  async tab(run: (page: Page) => Promise<void>, options: BrowserContextOptions = {}) {
    const context = await this.browser.newContext({ viewport: { width: 1280, height: 850 }, ...options });
    try {
      await run(await context.newPage());
    } finally {
      await context.close();
    }
  }

  /** Mở một địa chỉ và chờ ứng dụng nhận trang. Trả về mã trạng thái của phản hồi cuối (sau chuyển hướng). */
  async open(page: Page, path: string): Promise<number | undefined> {
    const response = await page.goto(this.url(path));
    await started(page);
    return response?.status();
  }
}

/** Ứng dụng đã vẽ hoặc hydrate xong: React đánh dấu phần tử nó gắn vào, và màn chờ văn bản đã hết. */
export const started = (page: Page) =>
  page.waitForFunction(() => {
    const root = document.getElementById('root');
    return !!root && Object.keys(root).some((k) => k.startsWith('__reactContainer')) && !root.querySelector('.boot');
  });

/** Ghi lại mọi lỗi và cảnh báo trang nói ra (gồm vi phạm CSP và lệch hydrate): một trang lành thì không nói gì. */
export function listen(page: Page): string[] {
  const said: string[] = [];
  page.on('pageerror', (e) => said.push(e.message));
  page.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) said.push(m.text());
  });
  return said;
}
