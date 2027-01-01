import { useEffect, type ReactNode } from 'react';
import { Outlet, useHref, useLocation } from 'react-router-dom';
import { APPARATUS_IDS } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS } from '../data/setups/index.ts';
import { useI18n } from '../i18n/context.tsx';
import { localeFile, splitLocale, withSlash } from '../i18n/locales.ts';
import { pageMeta } from '../i18n/meta.ts';
import { Link, NavLink } from '../i18n/routing.tsx';
import { useTheme } from '../lib/theme.ts';
import { applyHead, pageHead } from '../seo/head.ts';
import { CONTACT_EMAIL, REPOSITORY_URL } from '../site.ts';
import { LanguageSelect } from './LanguageSelect.tsx';
import { SearchBox } from './SearchBox.tsx';

const NAV = ['apparatus', 'connections', 'setups', 'safety'] as const;

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M11,3 H17 M12,3 V10 L5.5,21.5 A2.4,2.4 0 0 0 7.6,25 H20.4 A2.4,2.4 0 0 0 22.5,21.5 L16,10 V3" />
      <path className="logo-fill" d="M8.4,17.5 H19.6 L22,21.8 A1.8,1.8 0 0 1 20.4,24.4 H7.6 A1.8,1.8 0 0 1 6,21.8 Z" />
    </svg>
  );
}

/**
 * A sentence of interface text with one placeholder: the text stays a plain, translatable string, each language puts the
 * placeholder where its grammar wants it, and the link goes in there.
 */
function Filled({ text, slot, children }: { text: string; slot: string; children: ReactNode }) {
  const [before, after = ''] = text.split(slot);
  return (
    <>
      {before}
      {children}
      {after}
    </>
  );
}

export function Layout() {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();
  const t = useI18n();
  const { m } = t;
  /** The base path of the deployment, with a / at both ends. */
  const base = withSlash(useHref('/'));
  // A file written at build time (scripts/llms.ts), not a page of the app: a plain link, in the language being read.
  const llms = useHref(localeFile(t.locale, '/llms.txt'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // <head> per page: the same functions as the prerender step, so the two agree. On the first load this changes nothing;
  // after a navigation without a reload it brings the title, the canonical URL and the other tags to the page on screen.
  useEffect(() => {
    const rest = splitLocale(pathname).rest;
    const meta = pageMeta(t, rest);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    // The prerender step leaves the address of the deployment on <html>; the dev server has none.
    applyHead(document, pageHead(t, rest, { site: document.documentElement.dataset.site ?? '', base }, meta));
  }, [t, pathname, base]);

  return (
    <div className="app">
      <a className="skip" href="#main">
        {m.layout.skip}
      </a>
      <header className="top">
        <div className="wrap top-in">
          <Link className="brand" to="/">
            <Logo />
            <span>Apparatus</span>
          </Link>
          <nav className="nav" aria-label={m.layout.navLabel}>
            {NAV.map((n) => (
              <NavLink key={n} to={`/${n}`} className={({ isActive }) => (isActive ? 'on' : '')}>
                {m.layout.nav[n]}
              </NavLink>
            ))}
          </nav>
          <SearchBox hotkey />
          <LanguageSelect />
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? m.layout.themeToLight : m.layout.themeToDark}
            title={theme === 'dark' ? m.layout.themeLight : m.layout.themeDark}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === 'dark' ? (
                <path d="M12,4 V2 M12,22 V20 M4,12 H2 M22,12 H20 M6.3,6.3 L4.9,4.9 M19.1,19.1 L17.7,17.7 M6.3,17.7 L4.9,19.1 M19.1,4.9 L17.7,6.3 M12,7.5 A4.5,4.5 0 1 0 12,16.5 A4.5,4.5 0 1 0 12,7.5" />
              ) : (
                <path d="M20,14.5 A8,8 0 1 1 9.5,4 A6.5,6.5 0 0 0 20,14.5 Z" />
              )}
            </svg>
          </button>
        </div>
      </header>
      <main id="main" className="main">
        <Outlet />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <p>
            <strong>Apparatus</strong> — {m.layout.footer(APPARATUS_IDS.length, FAMILIES.length, SETUPS.length)}
          </p>
          <p className="foot-note">{m.layout.footNote}</p>
          <p className="foot-note">
            <Filled text={m.layout.contact} slot="{email}">
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </Filled>
          </p>
          <p className="foot-note">
            <Filled text={m.layout.source} slot="{repo}">
              <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
                {REPOSITORY_URL.replace('https://', '')}
              </a>
            </Filled>{' '}
            <Filled text={m.layout.llms} slot="{file}">
              <a href={llms}>llms.txt</a>
            </Filled>
          </p>
        </div>
      </footer>
    </div>
  );
}
