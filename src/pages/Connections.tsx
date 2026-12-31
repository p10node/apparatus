import { useEffect, useMemo } from 'react';
import { useUrlParams } from '../lib/hydrated.ts';
import { useParams } from 'react-router-dom';
import type { FamilyDef } from '../data/types.ts';
import { byCategory, getApparatus, isApparatusId } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { MATES } from '../data/mates.ts';
import { CATEGORY_ORDER } from '../data/taxonomy.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';
import { apparatusInFamily, pairings, setupsWithFamily } from '../lib/compat.ts';
import { ApparatusPill, FamilyChip } from '../components/Cards.tsx';
import { DiagramView } from '../components/DiagramView.tsx';
import { Rich } from '../components/Rich.tsx';
import { Thumb } from '../components/Thumb.tsx';

function ApparatusSelect({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) {
  const { m, name, tag } = useI18n();
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {CATEGORY_ORDER.map((c) => (
          <optgroup key={c} label={m.categories[c]}>
            {byCategory(c)
              .map((id) => ({ id, label: name(id) }))
              .sort((x, y) => x.label.localeCompare(y.label, tag))
              .map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function Checker() {
  const t = useI18n();
  const { m } = t;
  const c = m.connections.checker;
  const [params, setParams] = useUrlParams();
  const pa = params.get('a') ?? '';
  const pb = params.get('b') ?? '';
  const a = isApparatusId(pa) ? pa : 'round-bottom-flask';
  const b = isApparatusId(pb) ? pb : 'liebig-condenser';
  const set = (key: 'a' | 'b', id: string) => {
    const next = new URLSearchParams(params);
    next.set('a', a);
    next.set('b', b);
    next.set(key, id);
    setParams(next, { replace: true });
  };
  const result = useMemo(() => pairings(a, b), [a, b]);
  const A = getApparatus(a)!;
  const B = getApparatus(b)!;
  const noPorts = A.ports.length === 0 || B.ports.length === 0;

  return (
    <section className="sec checker" id="checker">
      <h2>{c.title}</h2>
      <p className="sec-note">{c.note}</p>
      <div className="checker-pick">
        <div className="checker-side">
          <Link to={`/apparatus/${a}`} title={t.name(a)}>
            <Thumb id={a} />
          </Link>
          <ApparatusSelect label={c.first} value={a} onChange={(id) => set('a', id)} />
        </div>
        <span className="checker-plus" aria-hidden="true">
          +
        </span>
        <div className="checker-side">
          <Link to={`/apparatus/${b}`} title={t.name(b)}>
            <Thumb id={b} />
          </Link>
          <ApparatusSelect label={c.second} value={b} onChange={(id) => set('b', id)} />
        </div>
      </div>
      <div className="checker-out" aria-live="polite">
        {result.length === 0 ? (
          <p className="checker-none">
            {noPorts ? c.noPorts : c.noPair}
          </p>
        ) : (
          <ul className="pairings">
            {result.map((p) => (
              <li key={`${p.a.id}-${p.b.id}`} className={p.sizeMismatch ? 'mismatch' : ''}>
                <FamilyChip id={p.family} />
                <span className="pairing-text">
                  <b>{t.port(a, p.a.id)}</b>
                  {p.a.size && <i> {p.a.size}</i>}
                  <span className="arrow" aria-hidden="true">
                    {' '}
                    ⟷{' '}
                  </span>
                  <b>{t.port(b, p.b.id)}</b>
                  {p.b.size && <i> {p.b.size}</i>}
                </span>
                {p.via && (
                  <span className="pairing-via">
                    {c.via} <Link to={`/apparatus/${p.via}`}>{t.name(p.via)}</Link>
                  </span>
                )}
                {p.sizeMismatch && (
                  <span className="pairing-via">
                    {c.mismatch.before}
                    <Link to="/apparatus/reducing-adapter">{c.mismatch.link}</Link>
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function FamilySection({ def, index }: { def: FamilyDef; index: number }) {
  const t = useI18n();
  const { m } = t;
  const family = t.family(def);
  const text = family.text;
  const title = t.familyName(def.id);
  const alt = t.familyAlt(def.id);
  const mates = MATES.filter((x) => x.family === family.id);
  const members = useMemo(() => apparatusInFamily(family.id), [family.id]);
  const setups = useMemo(() => setupsWithFamily(family.id), [family.id]);
  return (
    <section className="family" id={family.id}>
      <header className="family-head">
        <span className="family-no">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <h2>{title}</h2>
          {alt && (
            <p className="en-name" lang="en">
              {alt}
            </p>
          )}
        </div>
      </header>
      <div className="family-body">
        <div className="family-text">
          <p className="lede">{text.summary}</p>
          <h3>{m.connections.matesTitle}</h3>
          <ul className="mates">
            {mates.map((x) => (
              <li key={`${x.a}-${x.b}`}>
                <span title={m.portKinds[x.a].hint}>{m.portKinds[x.a].name}</span>
                <span className="arrow" aria-hidden="true">
                  ⟷
                </span>
                <span title={m.portKinds[x.b].hint}>{m.portKinds[x.b].name}</span>
              </li>
            ))}
          </ul>
          <h3>{m.connections.howTo}</h3>
          <ol className="steps">
            {text.howTo.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <figure className="family-fig">
          <DiagramView diagram={family.demo} title={m.connections.demo(title)} />
          <figcaption>
            {family.demo.parts
              .filter((p) => !p.silent)
              .map((p, i) => (
                <span key={p.key}>
                  <b>{i + 1}</b> <Link to={`/apparatus/${p.apparatus}`}>{t.name(p.apparatus)}</Link>
                  {p.role && <> — {p.role}</>}
                </span>
              ))}
          </figcaption>
        </figure>
      </div>
      <div className="do-dont">
        <div className="callout ok">
          <h3>{m.connections.dos}</h3>
          <ul className="list">
            {text.dos.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="callout warn">
          <h3>{m.connections.donts}</h3>
          <ul className="list">
            {text.donts.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
      {text.sizes && (
        <dl className="specs">
          {text.sizes.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <details className="family-more">
        <summary>
          {m.connections.members(members.length)}
          {setups.length > 0 && m.connections.inSetups(setups.length)}
        </summary>
        <div className="pill-row">
          {members.map((id) => (
            <ApparatusPill key={id} id={id} />
          ))}
        </div>
        {setups.length > 0 && (
          <p className="family-setups">
            {m.connections.setupsLabel}{' '}
            {setups.map((s, i) => (
              <span key={s.id}>
                {i > 0 && ' · '}
                <Link to={`/setups/${s.id}`}>{t.setupName(s.id)}</Link>
              </span>
            ))}
          </p>
        )}
      </details>
    </section>
  );
}

export function Connections() {
  const { id } = useParams();
  const t = useI18n();
  const { m } = t;
  useEffect(() => {
    if (!id) return;
    // Wait one frame for the element to render before scrolling to it.
    const t = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(t);
  }, [id]);

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{m.connections.eyebrow}</p>
        <h1>{m.connections.title}</h1>
        <p className="lede">
          <Rich text={m.connections.lede(FAMILIES.length)} />
        </p>
        <nav className="toc" aria-label={m.connections.toc}>
          {FAMILIES.map((f, i) => (
            <Link key={f.id} to={`/connections/${f.id}`}>
              <b>{String(i + 1).padStart(2, '0')}</b> {t.familyName(f.id)}
            </Link>
          ))}
        </nav>
      </header>
      <Checker />
      {FAMILIES.map((f, i) => (
        <FamilySection key={f.id} def={f} index={i} />
      ))}
    </div>
  );
}
