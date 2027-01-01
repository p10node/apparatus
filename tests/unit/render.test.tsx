/**
 * Renders pages on the server as the prerender step does (scripts/prerender.tsx): right language, right content, right links,
 * and the title / description / canonical URL from src/i18n/meta.ts.
 */
import { describe, expect, test } from 'bun:test';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App.tsx';
import { NAMES, loadProse } from '../../src/content/index.ts';
import { makeI18n } from '../../src/i18n/i18n.ts';
import { MESSAGES } from '../../src/i18n/messages/index.ts';
import { pageMeta } from '../../src/i18n/meta.ts';
import { CONTACT_EMAIL, REPOSITORY_URL } from '../../src/site.ts';

async function html(url: string, basename = '/') {
  const { prelude } = await prerender(
    <StaticRouter basename={basename} location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  return new Response(prelude).text();
}

describe('server rendering', () => {
  test('the home page defaults to English; links have no prefix and end in /', async () => {
    const h = await html('/');
    expect(h).toContain(MESSAGES.en.home.title);
    expect(h).toContain('href="/apparatus/"');
    expect(h).not.toContain('href="/vi/');
  });

  test('Vietnamese page: Vietnamese content, links keep the /vi/ prefix', async () => {
    const h = await html('/vi/apparatus/burette/');
    expect(h).toContain(NAMES.vi.apparatus.burette.name);
    expect(h).toContain((await loadProse('vi')).apparatus.burette.summary.slice(0, 40));
    expect(h).toContain('href="/vi/apparatus/"');
  });

  test('setup: the diagram carries notes in the right language', async () => {
    const en = await html('/setups/simple-distillation/');
    const vi = await html('/vi/setups/simple-distillation/');
    const notesEn = (await loadProse('en')).setups['simple-distillation']!.notes!;
    const notesVi = (await loadProse('vi')).setups['simple-distillation']!.notes!;
    for (const n of notesEn) expect(en).toContain(n);
    for (const n of notesVi) expect(vi).toContain(n);
  });

  test('deployed under a subfolder: links carry the base path', async () => {
    const h = await html('/sub/vi/', '/sub/');
    expect(h).toContain('href="/sub/vi/apparatus/"');
  });

  test('the footer of every page has the contact address, as a mailto link, in a sentence in the right language', async () => {
    for (const [url, locale] of [['/', 'en'], ['/vi/safety/', 'vi'], ['/vi/khong-co/', 'vi']] as const) {
      const h = await html(url);
      const [before, after] = MESSAGES[locale].layout.contact.split('{email}');
      expect(h).toContain(`<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`);
      expect(h).toContain(before!.trim());
      expect(h).toContain(after!.trim());
    }
  });

  test('the footer of every page links to the source repository and to llms.txt of the language being read', async () => {
    for (const [url, locale, llms, basename] of [
      ['/', 'en', '/llms.txt', '/'],
      ['/vi/apparatus/burette/', 'vi', '/vi/llms.txt', '/'],
      ['/sub/vi/', 'vi', '/sub/vi/llms.txt', '/sub/'],
    ] as const) {
      const h = await html(url, basename);
      const footer = h.slice(h.indexOf('<footer'));
      expect(footer).toContain(`<a href="${REPOSITORY_URL}"`);
      expect(footer).toContain(`<a href="${llms}">llms.txt</a>`);
      for (const sentence of [MESSAGES[locale].layout.source, MESSAGES[locale].layout.llms]) {
        for (const piece of sentence.split(/\{\w+\}/)) expect(footer).toContain(piece.trim());
      }
    }
  });

  test('an unknown path gives the not-found page, in the right language', async () => {
    expect(await html('/vi/khong-co/')).toContain(MESSAGES.vi.notFound.title('page'));
    expect(await html('/nothing-here/')).toContain(MESSAGES.en.notFound.title('page'));
  });
});

describe('page titles and canonical URLs', () => {
  test('every kind of page has a title, a description and a canonical URL', async () => {
    const en = makeI18n('en', await loadProse('en'));
    const vi = makeI18n('vi', await loadProse('vi'));
    expect(pageMeta(en, '/').title).toBe(MESSAGES.en.meta.title);
    expect(pageMeta(vi, '/apparatus/beaker/').title).toBe(MESSAGES.vi.meta.page(MESSAGES.vi.meta.item(NAMES.vi.apparatus.beaker.name)[0]!));
    expect(pageMeta(vi, '/apparatus/beaker/').name).toBe(NAMES.vi.apparatus.beaker.name);
    expect(pageMeta(en, '/apparatus/beaker').canonical).toBe('/apparatus/beaker/');
    // The page of one connection type duplicates the Connections page: its canonical URL points there.
    expect(pageMeta(en, '/connections/hose/').canonical).toBe('/connections/');
    expect(pageMeta(en, '/setups/titration/').description.length).toBeGreaterThan(20);
    expect(pageMeta(en, '/connections/').description).not.toContain('*');
    expect(pageMeta(en, '/apparatus/not-a-thing/').found).toBe(false);
  });
});
