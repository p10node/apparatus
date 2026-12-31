import { SETUPS } from '../data/setups/index.ts';
import { useUrlParams } from '../lib/hydrated.ts';
import { DOMAIN_ORDER, isDomain } from '../data/taxonomy.ts';
import { useI18n } from '../i18n/context.tsx';
import { SetupCard } from '../components/Cards.tsx';

export function Setups() {
  const { m } = useI18n();
  const [params, setParams] = useUrlParams();
  const dRaw = params.get('d');
  const domain = isDomain(dRaw) ? dRaw : null;
  const lv = Number(params.get('l'));
  const level = lv === 1 || lv === 2 || lv === 3 ? lv : null;
  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const shown = SETUPS.filter((s) => (!domain || s.domains.includes(domain)) && (!level || s.level === level));
  const domains = DOMAIN_ORDER.filter((d) => SETUPS.some((s) => s.domains.includes(d)));

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{m.setups.eyebrow}</p>
        <h1>{m.setups.title}</h1>
        <p className="lede">{m.setups.lede(SETUPS.length)}</p>
        <div className="filter-bar">
          <div className="seg" role="group" aria-label={m.setups.domain}>
            <button type="button" className={!domain ? 'on' : ''} onClick={() => set('d', null)}>
              {m.setups.all}
            </button>
            {domains.map((d) => (
              <button key={d} type="button" className={domain === d ? 'on' : ''} onClick={() => set('d', domain === d ? null : d)}>
                {m.domains[d].name}
              </button>
            ))}
          </div>
          <div className="seg" role="group" aria-label={m.setups.level}>
            <button type="button" className={!level ? 'on' : ''} onClick={() => set('l', null)}>
              {m.setups.allLevels}
            </button>
            {([1, 2, 3] as const).map((l) => (
              <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => set('l', level === l ? null : String(l))}>
                {m.levels[l]}
              </button>
            ))}
          </div>
        </div>
      </header>
      <p className="result-count" aria-live="polite">
        {m.setups.count(shown.length)}
      </p>
      {shown.length === 0 ? (
        <div className="empty">
          <p>{m.setups.empty}</p>
          <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>
            {m.setups.clear}
          </button>
        </div>
      ) : (
        <div className="grid-setups">
          {shown.map((s) => (
            <SetupCard key={s.id} setup={s} />
          ))}
        </div>
      )}
    </div>
  );
}
