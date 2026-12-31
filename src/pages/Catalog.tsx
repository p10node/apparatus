import { useMemo } from 'react';
import { useUrlParams } from '../lib/hydrated.ts';
import type { Category } from '../data/types.ts';
import { APPARATUS_IDS, getApparatus } from '../data/apparatus/index.ts';
import { CATEGORY_ORDER, DOMAIN_ORDER, isCategory, isDomain } from '../data/taxonomy.ts';
import { MESSAGES } from '../i18n/messages/index.ts';
import { LOCALE_INFO } from '../i18n/locales.ts';
import { useI18n } from '../i18n/context.tsx';
import { search } from '../lib/search.ts';
import { ApparatusCard } from '../components/Cards.tsx';

export function Catalog() {
  const t = useI18n();
  const { m } = t;
  const secondary = LOCALE_INFO[t.locale].secondary;
  const [params, setParams] = useUrlParams();
  const dRaw = params.get('d');
  const cRaw = params.get('c');
  const domain = isDomain(dRaw) ? dRaw : null;
  const category = isCategory(cRaw) ? cRaw : null;
  const q = params.get('q') ?? '';

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Filter by search term and domain first; the counts per category are taken over that set.
  const pool = useMemo(() => {
    const base: string[] = q.trim() ? search(t, q, { types: ['apparatus'], limit: 500 }).map((h) => h.id) : [...APPARATUS_IDS];
    return domain ? base.filter((id) => getApparatus(id)!.domains.includes(domain)) : base;
  }, [t, q, domain]);

  const counts = useMemo(() => {
    const m = new Map<Category, number>();
    for (const id of pool) {
      const c = getApparatus(id)!.category;
      m.set(c, (m.get(c) ?? 0) + 1);
    }
    return m;
  }, [pool]);

  const shown = category ? pool.filter((id) => getApparatus(id)!.category === category) : pool;
  const grouped = !q.trim();
  const groups = grouped
    ? CATEGORY_ORDER.map((c) => ({ c, ids: shown.filter((id) => getApparatus(id)!.category === c) })).filter((g) => g.ids.length)
    : [];

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{m.catalog.eyebrow}</p>
        <h1>{m.catalog.title}</h1>
        <p className="lede">{m.catalog.lede(APPARATUS_IDS.length, CATEGORY_ORDER.length)}</p>
      </header>

      <div className="catalog">
        <aside className="filters" aria-label={m.catalog.filters}>
          <label className="field">
            <span>{m.catalog.filterByName}</span>
            <input
              type="search"
              value={q}
              placeholder={m.catalog.filterPlaceholder}
              onChange={(e) => set('q', e.target.value || null)}
              spellCheck={false}
            />
          </label>

          <div className="filter-group">
            <h2>{m.catalog.domain}</h2>
            <div className="seg">
              <button type="button" className={!domain ? 'on' : ''} onClick={() => set('d', null)}>
                {m.catalog.all}
              </button>
              {DOMAIN_ORDER.map((d) => (
                <button key={d} type="button" className={domain === d ? 'on' : ''} onClick={() => set('d', domain === d ? null : d)}>
                  {m.domains[d].name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h2>{m.catalog.group}</h2>
            <ul className="cat-list">
              <li>
                <button type="button" className={!category ? 'on' : ''} onClick={() => set('c', null)}>
                  <span>{m.catalog.allGroups}</span>
                  <b>{pool.length}</b>
                </button>
              </li>
              {CATEGORY_ORDER.map((c) => {
                const n = counts.get(c) ?? 0;
                return (
                  <li key={c}>
                    <button
                      type="button"
                      className={category === c ? 'on' : ''}
                      disabled={!n && category !== c}
                      onClick={() => set('c', category === c ? null : c)}
                    >
                      <span>{m.categories[c]}</span>
                      <b>{n}</b>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <div className="catalog-main">
          <p className="result-count" aria-live="polite">
            {m.catalog.count(shown.length)}
            {q.trim() && m.catalog.matching(q.trim())}
            {domain && <> · {m.domains[domain].name}</>}
            {category && <> · {m.categories[category]}</>}
          </p>
          {shown.length === 0 && (
            <div className="empty">
              <p>{m.catalog.empty}</p>
              <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>
                {m.catalog.clear}
              </button>
            </div>
          )}
          {grouped ? (
            groups.map((g) => (
              <section key={g.c} className="cat-sec">
                <h2 className="h-cat">
                  {m.categories[g.c]} {secondary && <span lang={LOCALE_INFO[secondary].tag}>{MESSAGES[secondary].categories[g.c]}</span>}{' '}
                  <b>{g.ids.length}</b>
                </h2>
                <div className="grid-apparatus">
                  {g.ids.map((id) => (
                    <ApparatusCard key={id} id={id} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="grid-apparatus">
              {shown.map((id) => (
                <ApparatusCard key={id} id={id} showCategory />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
