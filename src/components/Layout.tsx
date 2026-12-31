import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { APPARATUS_IDS } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS } from '../data/setups/index.ts';
import { useI18n } from '../i18n/context.tsx';
import { splitLocale } from '../i18n/locales.ts';
import { pageMeta } from '../i18n/meta.ts';
import { Link, NavLink } from '../i18n/routing.tsx';
import { useTheme } from '../lib/theme.ts';
import { CONTACT_EMAIL } from '../site.ts';
import { LanguageSelect } from './LanguageSelect.tsx';
import { SearchBox } from './SearchBox.tsx';

const NAV = ['apparatus', 'connections', 'setups', 'safety'] as const;

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M11,3 H17 M12,3 V10 L5.5,21.5 A2.4,2.4 0 0 0 7.6,25 H20.4 A2.4,2.4 0 0 0 22.5,21.5 L16,10 V3" />
      <path className="logo-fill" d="M8.4,17.5 H19.6 L22,21.8 A1.8,1.8 0 0 1 20.4,24.4 H7.6 A1.8,1.8 0 0 1 6,21.8 Z" />
    </svg>
  );
}

export function Layout() {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();
  const t = useI18n();
  const { m } = t;
  // The contact sentence is a plain string with an {email} placeholder; the address goes in there as a link.
  const [contactBefore, contactAfter = ''] = m.layout.contact.split('{email}');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Title and description per page: the same function as the prerender step, so the two agree.
  useEffect(() => {
    const meta = pageMeta(t, splitLocale(pathname).rest);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [t, pathname]);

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
            {contactBefore}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            {contactAfter}
          </p>
        </div>
      </footer>
    </div>
  );
}
