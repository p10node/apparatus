import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Port } from '../data/types.ts';
import { byCategory, getApparatus, isApparatusId } from '../data/apparatus/index.ts';
import { matesOf } from '../data/mates.ts';
import { FAMILIES } from '../data/families.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';
import { partnersOf, setupsUsing } from '../lib/compat.ts';
import { ApparatusPill, DomainChips, FamilyChip, SetupCard } from '../components/Cards.tsx';
import { GlyphView } from '../components/GlyphView.tsx';
import { SHOWCASE } from '../components/Thumb.tsx';
import { NotFound } from './NotFound.tsx';

const SHOWN = 6;

function PortRow({ selfId, port, index, active, onActive }: { selfId: string; port: Port; index: number; active: boolean; onActive: (id: string | null) => void }) {
  const t = useI18n();
  const { m } = t;
  const [all, setAll] = useState(false);
  const partners = useMemo(() => partnersOf(selfId, port), [selfId, port]);
  const mates = matesOf(port.kind);
  // Grouped by connection type, in the order of the Connections page.
  const groups = FAMILIES.map((f) => ({ family: f.id, items: partners.filter((p) => p.family === f.id) })).filter((g) => g.items.length);
  const hidden = groups.reduce((n, g) => n + Math.max(g.items.length - SHOWN, 0), 0);
  return (
    <li
      className={`port${active ? ' on' : ''}`}
      onMouseEnter={() => onActive(port.id)}
      onMouseLeave={() => onActive(null)}
      onFocus={() => onActive(port.id)}
      onBlur={() => onActive(null)}
    >
      <div className="port-head">
        <span className="port-no">{index + 1}</span>
        <div>
          <strong>{t.port(selfId, port.id)}</strong>
          <span className="port-kind">
            {m.portKinds[port.kind].name}
            {port.size && <b> {port.size}</b>}
            {port.fit && <> · {m.fits[port.fit]}</>}
          </span>
        </div>
      </div>
      <p className="port-hint">{m.portKinds[port.kind].hint}</p>
      {mates.length > 0 && (
        <p className="port-mates">{m.apparatus.matesWith(mates.map((x) => t.lower(m.portKinds[x.kind].name)).join(', '), port.size)}</p>
      )}
      {groups.length === 0 && <p className="port-mates">{m.apparatus.noPartners}</p>}
      {groups.map((g) => (
        <div key={g.family} className="port-group">
          <FamilyChip id={g.family} />
          <div className="port-partners">
            {(all ? g.items : g.items.slice(0, SHOWN)).map((p) => (
              <ApparatusPill key={p.id} id={p.id} suffix={p.via ? m.apparatus.via(t.name(p.via)) : undefined} />
            ))}
          </div>
        </div>
      ))}
      {(hidden > 0 || all) && (
        <button type="button" className="link-btn" onClick={() => setAll((v) => !v)}>
          {all ? m.apparatus.showLess : m.apparatus.showMore(hidden)}
        </button>
      )}
    </li>
  );
}

export function ApparatusPage() {
  const { id = '' } = useParams();
  const t = useI18n();
  const { m } = t;
  const def = getApparatus(id);
  const [activePort, setActivePort] = useState<string | null>(null);
  const used = useMemo(() => setupsUsing(id), [id]);
  if (!def || !isApparatusId(id)) return <NotFound what="apparatus" />;
  const content = t.prose.apparatus[id];
  const title = t.name(id);
  const alt = t.alt(id);
  const aliases = t.names.apparatus[id].aliases;
  const siblings = byCategory(def.category);
  const pos = siblings.indexOf(id as (typeof siblings)[number]);
  const prev = pos > 0 ? siblings[pos - 1] : undefined;
  const next = pos >= 0 && pos < siblings.length - 1 ? siblings[pos + 1] : undefined;

  return (
    <article className="wrap page">
      <nav className="crumbs" aria-label={m.apparatus.crumbs}>
        <Link to="/apparatus">{m.layout.nav.apparatus}</Link>
        <span>/</span>
        <Link to={`/apparatus?c=${def.category}`}>{m.categories[def.category]}</Link>
      </nav>

      <header className="a-hero">
        <figure className="a-fig">
          <GlyphView id={id} props={SHOWCASE} pad={14} showAnchors={def.ports.map((p) => p.id)} activeAnchor={activePort} title={title} />
          {def.ports.length > 0 && <figcaption>{m.apparatus.figCaption}</figcaption>}
        </figure>
        <div className="a-intro">
          <h1>{title}</h1>
          {alt && (
            <p className="en-name" lang="en">
              {alt}
            </p>
          )}
          {aliases && aliases.length > 0 && (
            <p className="aliases">
              {m.apparatus.alsoCalled} {aliases.join(', ')}
            </p>
          )}
          <p className="chips">
            <DomainChips domains={def.domains} />
            <Link className="chip" to={`/apparatus?c=${def.category}`}>
              {m.categories[def.category]}
            </Link>
          </p>
          {content ? <p className="lede">{content.summary}</p> : <p className="lede muted">{m.apparatus.noContent}</p>}
          {content?.specs && content.specs.length > 0 && (
            <dl className="specs">
              {content.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {content && (
        <div className="cols">
          <div className="col-main">
            <section className="sec">
              <h2>{m.apparatus.uses}</h2>
              <ul className="list">
                {content.uses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </section>
            <section className="sec">
              <h2>{m.apparatus.howTo}</h2>
              <ol className="steps">
                {content.howTo.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ol>
            </section>
            {content.variants && content.variants.length > 0 && (
              <section className="sec">
                <h2>{m.apparatus.variants}</h2>
                <dl className="defs">
                  {content.variants.map((v) => (
                    <div key={v.name}>
                      <dt>{v.name}</dt>
                      <dd>{v.note}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {content.alternatives && content.alternatives.length > 0 && (
              <section className="sec">
                <h2>{m.apparatus.alternatives}</h2>
                <ul className="list">
                  {content.alternatives.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
          <div className="col-side">
            <section className="sec callout warn">
              <h2>{m.apparatus.cautions}</h2>
              <ul className="list">
                {content.cautions.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </section>
            {content.tips && content.tips.length > 0 && (
              <section className="sec callout tip">
                <h2>{m.apparatus.tips}</h2>
                <ul className="list">
                  {content.tips.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}

      {def.ports.length > 0 && (
        <section className="sec">
          <h2>{m.apparatus.portsTitle}</h2>
          <p className="sec-note">
            {m.apparatus.portsNote.before}
            <Link to="/connections">{m.apparatus.portsNote.link}</Link>
            {m.apparatus.portsNote.after}
          </p>
          <ul className="ports">
            {def.ports.map((p, i) => (
              <PortRow key={`${id}:${p.id}`} selfId={id} port={p} index={i} active={activePort === p.id} onActive={setActivePort} />
            ))}
          </ul>
        </section>
      )}

      {content?.pairsWith && content.pairsWith.length > 0 && (
        <section className="sec">
          <h2>{m.apparatus.pairsWith}</h2>
          <ul className="pairs">
            {content.pairsWith.map((p) => (
              <li key={p.id}>
                <ApparatusPill id={p.id} />
                <span>{p.why}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {used.length > 0 && (
        <section className="sec">
          <h2>{m.apparatus.inSetups(used.length)}</h2>
          <div className="grid-setups">
            {used.map((s) => (
              <SetupCard key={s.id} setup={s} />
            ))}
          </div>
        </section>
      )}

      <nav className="prev-next" aria-label={m.apparatus.prevNext}>
        {prev ? (
          <Link to={`/apparatus/${prev}`}>
            <span>{m.apparatus.prev}</span>
            <strong>{t.name(prev)}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="next" to={`/apparatus/${next}`}>
            <span>{m.apparatus.next}</span>
            <strong>{t.name(next)}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
