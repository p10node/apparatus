import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSetup } from '../data/setups/index.ts';
import { assemble } from '../engine/assemble.ts';
import { listApparatus, listConnections } from '../engine/validate.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link, useLocaleNavigate } from '../i18n/routing.tsx';
import { ApparatusPill, DomainChips, FamilyChip, Level, SetupCard } from '../components/Cards.tsx';
import { DiagramView } from '../components/DiagramView.tsx';
import { NotFound } from './NotFound.tsx';

export function SetupPage() {
  const { id = '' } = useParams();
  const t = useI18n();
  const { m } = t;
  const nameOf = t.name;
  const def = getSetup(id);
  const setup = def && t.setup(def);
  const [active, setActive] = useState<string | null>(null);
  const navigate = useLocaleNavigate();
  const data = useMemo(() => {
    if (!setup) return null;
    return {
      asm: assemble(setup.diagram),
      connections: listConnections(setup.diagram),
      inventory: listApparatus(setup.diagram),
    };
  }, [setup]);
  if (!setup || !data) return <NotFound what="setup" />;
  const text = setup.text;
  const title = t.setupName(setup.id);
  const alt = t.setupAlt(setup.id);

  const legend = data.asm.parts.filter((p) => p.index > 0);
  const partName = (key: string) => {
    const part = setup.diagram.parts.find((p) => p.key === key);
    return part ? nameOf(part.apparatus) : key;
  };
  const related = (setup.related ?? []).map(getSetup).filter((s) => !!s);

  return (
    <article className="wrap page">
      <nav className="crumbs" aria-label={m.apparatus.crumbs}>
        <Link to="/setups">{m.layout.nav.setups}</Link>
      </nav>
      <header className="page-head">
        <h1>{title}</h1>
        {alt && (
          <p className="en-name" lang="en">
            {alt}
          </p>
        )}
        <p className="chips">
          <DomainChips domains={setup.domains} />
          <Level level={setup.level} />
        </p>
        <p className="lede">{text.purpose}</p>
      </header>

      <div className="setup-stage">
        <figure className="setup-fig">
          <DiagramView
            diagram={setup.diagram}
            active={active}
            onActive={setActive}
            onPick={(key) => {
              const part = setup.diagram.parts.find((p) => p.key === key);
              if (part) navigate(`/apparatus/${part.apparatus}`);
            }}
            title={m.setup.diagram(title)}
          />
          <figcaption>{m.setup.figCaption}</figcaption>
        </figure>
        <aside className="legend" aria-label={m.setup.legend}>
          <h2>{m.setup.parts}</h2>
          <ol>
            {legend.map((p) => (
              <li
                key={p.part.key}
                className={active === p.part.key ? 'on' : ''}
                onMouseEnter={() => setActive(p.part.key)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="legend-no">{p.index}</span>
                <span>
                  <Link to={`/apparatus/${p.part.apparatus}`}>{nameOf(p.part.apparatus)}</Link>
                  {p.part.role && <span className="role">{p.part.role}</span>}
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <div className="cols">
        <div className="col-main">
          <section className="sec">
            <h2>{m.setup.principle}</h2>
            <p>{text.principle}</p>
          </section>
          <section className="sec">
            <h2>{m.setup.assembly}</h2>
            <ol className="steps">
              {text.assembly.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
          <section className="sec">
            <h2>{m.setup.procedure}</h2>
            <ol className="steps">
              {text.procedure.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
          {text.variations && text.variations.length > 0 && (
            <section className="sec">
              <h2>{m.setup.variations}</h2>
              <dl className="defs">
                {text.variations.map((v) => (
                  <div key={v.name}>
                    <dt>{v.name}</dt>
                    <dd>{v.note}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
        <div className="col-side">
          <section className="sec callout warn">
            <h2>{m.setup.cautions}</h2>
            <ul className="list">
              {text.cautions.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
          {text.mistakes && text.mistakes.length > 0 && (
            <section className="sec callout tip">
              <h2>{m.setup.mistakes}</h2>
              <ul className="list">
                {text.mistakes.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {data.connections.length > 0 && (
        <section className="sec">
          <h2>{m.setup.connections}</h2>
          <p className="sec-note">{m.setup.connectionsNote}</p>
          <div className="table-wrap">
            <table className="conn">
              <thead>
                <tr>
                  <th>{m.setup.col.family}</th>
                  <th>{m.setup.col.from}</th>
                  <th>{m.setup.col.to}</th>
                  <th>{m.setup.col.via}</th>
                </tr>
              </thead>
              <tbody>
                {data.connections.map((c, i) => (
                  <tr
                    key={i}
                    onMouseEnter={() => setActive(c.a.key)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <td>
                      <FamilyChip id={c.family} />
                    </td>
                    <td>
                      <b>{partName(c.a.key)}</b>
                      <span>
                        {t.port(c.a.apparatus, c.a.port.id)}
                        {c.a.port.size ? ` · ${c.a.port.size}` : ''}
                      </span>
                    </td>
                    <td>
                      <b>{partName(c.b.key)}</b>
                      <span>
                        {t.port(c.b.apparatus, c.b.port.id)}
                        {c.b.port.size ? ` · ${c.b.port.size}` : ''}
                      </span>
                    </td>
                    <td>
                      {c.via ? <Link to={`/apparatus/${c.via}`}>{nameOf(c.via)}</Link> : <span className="muted">{m.setup.direct}</span>}
                      {c.note && <span>{c.note}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="sec">
        <h2>{m.setup.inventory}</h2>
        <div className="pill-row">
          {data.inventory.map((it) => (
            <ApparatusPill key={it.id} id={it.id} suffix={it.count > 1 ? `× ${it.count}` : undefined} />
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec">
          <h2>{m.setup.related}</h2>
          <div className="grid-setups">
            {related.map((s) => (
              <SetupCard key={s.id} setup={s} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
