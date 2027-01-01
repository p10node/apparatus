/**
 * Takes the images that are made from the site itself and kept in public/:
 *
 *   og.png, og-vi.png                  the sharing image of each language (Open Graph), 1200 × 630: the page /dev/og
 *   favicon.ico                        16, 32 and 48 px, for browsers and crawlers that ask for /favicon.ico
 *   apple-touch-icon.png               180 px, square: iOS rounds the corners itself
 *   icon-192.png, icon-512.png         for the web manifest (public/site.webmanifest), and the logo named in the structured data
 *   icon-maskable-512.png              the same with no rounded corners, for launchers that cut their own shape
 *
 * The icons are public/favicon.svg at each size. Run by hand when the logo, the sharing page or the counts change, and
 * commit the result:
 *
 *   bun run build && bun run brand
 *
 * Needs the built site and a browser, found the way the browser tests find one (tests/browser/site.ts).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES } from '../src/i18n/locales.ts';
import { SHARE_IMAGE } from '../src/site.ts';
import { Site } from '../tests/browser/site.ts';

const PUBLIC = join(import.meta.dir, '../public');
const logo = readFileSync(join(PUBLIC, 'favicon.svg'), 'utf8');
/** The logo filling its square, for the places that cut the corners themselves. */
const square = logo.replace(/ rx="[^"]*"/, '');
if (square === logo) throw new Error('brand: public/favicon.svg has no rounded rectangle to square off.');

/** An .ico file holding PNG images: a 6-byte header, a 16-byte entry per image, then the images. */
function ico(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

const written: string[] = [];
const save = (file: string, data: Buffer) => {
  writeFileSync(join(PUBLIC, file), data);
  written.push(`${file} ${Math.round(data.length / 1024)} KB`);
};

const site = await Site.start();
try {
  for (const locale of LOCALES) {
    await site.tab(
      async (page) => {
        // The light theme whatever the machine: the image must be the same wherever it is taken.
        await site.open(page, `/dev/og/?lang=${locale}&theme=light`);
        await page.evaluate(() => document.fonts.ready);
        save(SHARE_IMAGE.file(locale), await page.locator('.og').screenshot({ type: 'png' }));
      },
      { viewport: { width: SHARE_IMAGE.width, height: SHARE_IMAGE.height }, deviceScaleFactor: 1 },
    );
  }

  await site.tab(async (page) => {
    const png = async (svg: string, size: number) => {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
      return page.screenshot({ type: 'png', omitBackground: true });
    };
    const small: { size: number; png: Buffer }[] = [];
    for (const size of [16, 32, 48]) small.push({ size, png: await png(logo, size) });
    save('favicon.ico', ico(small));
    save('apple-touch-icon.png', await png(square, 180));
    save('icon-192.png', await png(logo, 192));
    save('icon-512.png', await png(logo, 512));
    save('icon-maskable-512.png', await png(square, 512));
  });
} finally {
  await site.stop();
}
console.log(`brand: ${written.join(', ')}.`);
