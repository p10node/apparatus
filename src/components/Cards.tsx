import type { Domain, FamilyId, SetupDef } from '../data/types.ts';
import { getApparatus } from '../data/apparatus/index.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';
import { DiagramView } from './DiagramView.tsx';
import { Thumb } from './Thumb.tsx';

export function DomainChips({ domains }: { domains: Domain[] }) {
  const { m } = useI18n();
  return (
    <>
      {domains.map((d) => (
        <span key={d} className={`chip d-${d}`}>
          {m.domains[d].name}
        </span>
      ))}
    </>
  );
}

export function FamilyChip({ id }: { id: FamilyId }) {
  const { familyName } = useI18n();
  return (
    <Link className="chip chip-family" to={`/connections/${id}`}>
      {familyName(id)}
    </Link>
  );
}

export function Level({ level }: { level: 1 | 2 | 3 }) {
  const { m } = useI18n();
  return (
    <span className="level" title={m.levelTitle(m.levels[level])}>
      <span className="level-dots" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= level ? 'on' : ''} />
        ))}
      </span>
      {m.levels[level]}
    </span>
  );
}

/** Secondary name (the international term) under the main name, only when the language being read has one. */
function Alt({ text }: { text?: string }) {
  return text ? (
    <span className="en" lang="en">
      {text}
    </span>
  ) : null;
}

export function ApparatusCard({ id, note, showCategory }: { id: string; note?: string; showCategory?: boolean }) {
  const { m, name, alt } = useI18n();
  const def = getApparatus(id);
  if (!def) return null;
  return (
    <Link className="card a-card" to={`/apparatus/${id}`}>
      <Thumb id={id} />
      <span className="a-card-text">
        <strong>{name(id)}</strong>
        <Alt text={alt(id)} />
        {showCategory && <span className="meta">{m.categories[def.category]}</span>}
        {note && <span className="note-line">{note}</span>}
      </span>
    </Link>
  );
}

/** Compact form: one line, used in the "used with" and "connects to" lists. */
export function ApparatusPill({ id, suffix }: { id: string; suffix?: string }) {
  const { name } = useI18n();
  if (!getApparatus(id)) return null;
  return (
    <Link className="pill" to={`/apparatus/${id}`}>
      <Thumb id={id} />
      <span>
        {name(id)}
        {suffix && <em> {suffix}</em>}
      </span>
    </Link>
  );
}

export function SetupCard({ setup }: { setup: SetupDef }) {
  const t = useI18n();
  const v = t.setup(setup);
  const title = t.setupName(setup.id);
  return (
    <Link className="card s-card" to={`/setups/${setup.id}`}>
      <span className="s-card-fig">
        <DiagramView diagram={v.diagram} tags={false} notes={false} title={title} />
      </span>
      <span className="s-card-text">
        <strong>{title}</strong>
        <Alt text={t.setupAlt(setup.id)} />
        <span className="purpose">{v.text.purpose}</span>
        <span className="s-card-meta">
          <DomainChips domains={setup.domains} />
          <Level level={setup.level} />
        </span>
      </span>
    </Link>
  );
}
