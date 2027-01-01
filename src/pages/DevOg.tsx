import { use } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DiagramView } from '../components/DiagramView.tsx';
import { Logo } from '../components/Layout.tsx';
import { loadProse } from '../content/index.ts';
import { APPARATUS_IDS } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { makeI18n } from '../i18n/i18n.ts';
import { DEFAULT_LOCALE, isLocale } from '../i18n/locales.ts';

/**
 * The sharing image of the site (Open Graph), as a page: /dev/og, or /dev/og?lang=vi for another language.
 * scripts/brand.ts photographs it at 1200 × 630 into public/og.png and public/og-vi.png. It is drawn with the
 * site's own styles, text and drawings, so that the image changes with them when it is taken again.
 */
export function DevOg() {
  const [q] = useSearchParams();
  const lang = q.get('lang');
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const t = makeI18n(locale, use(loadProse(locale)));
  const { m } = t;
  const setup = getSetup('simple-distillation');
  // The address of the deployment, left on <html> by the prerender step (scripts/prerender.tsx).
  const site = typeof document === 'undefined' ? undefined : document.documentElement.dataset.site;
  const stats: [number, string][] = [
    [APPARATUS_IDS.length, m.home.stats.apparatus(APPARATUS_IDS.length)],
    [FAMILIES.length, m.home.stats.families(FAMILIES.length)],
    [SETUPS.length, m.home.stats.setups(SETUPS.length)],
  ];
  return (
    <div className="og" lang={t.tag}>
      <div className="og-text">
        <div className="og-brand">
          <Logo />
          <span>Apparatus</span>
        </div>
        <h1>{m.home.title}</h1>
        <ul className="og-stats">
          {stats.map(([n, label]) => (
            <li key={label}>
              <b>{n}</b> {label}
            </li>
          ))}
        </ul>
        {site && <p className="og-url">{new URL(site).host}</p>}
      </div>
      {setup && (
        <div className="og-fig">
          <DiagramView diagram={t.setup(setup).diagram} notes={false} tags={false} />
        </div>
      )}
    </div>
  );
}
