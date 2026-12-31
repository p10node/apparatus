import { byCategory } from '../data/apparatus/index.ts';
import type { FamilyId } from '../data/types.ts';
import type { HazardId } from '../content/types.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';
import { ApparatusCard } from '../components/Cards.tsx';

/** The structural part of each hazard group: order and related pages. The text lives in src/content/<locale>/safety.ts. */
const HAZARDS: { id: HazardId; link: { family: FamilyId } | { apparatus: string } }[] = [
  { id: 'glass', link: { family: 'stopper' } },
  { id: 'heat', link: { family: 'support' } },
  { id: 'chemicals', link: { apparatus: 'fume-hood' } },
  { id: 'gas', link: { family: 'hose' } },
  { id: 'electricity', link: { family: 'electrical' } },
  { id: 'light', link: { family: 'optical' } },
  { id: 'biology', link: { family: 'microscopy' } },
];

export function Safety() {
  const t = useI18n();
  const { m } = t;
  const s = t.prose.safety;

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{m.safety.eyebrow}</p>
        <h1>{m.safety.title}</h1>
        <p className="lede">{s.intro}</p>
        <p className="callout warn slim">
          {s.disclaimer} <b>{s.emergency}</b>
        </p>
      </header>

      <section className="sec">
        <h2>{m.safety.before}</h2>
        <ol className="steps two-col">
          {s.before.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </section>

      <section className="sec">
        <h2>{m.safety.ppe}</h2>
        <div className="grid-apparatus">
          {byCategory('safety').map((id) => (
            <ApparatusCard key={id} id={id} />
          ))}
        </div>
      </section>

      <section className="sec">
        <h2>{m.safety.hazards}</h2>
        <div className="hazards">
          {HAZARDS.map((h) => {
            const text = s.hazards[h.id];
            const link =
              'family' in h.link
                ? { to: `/connections/${h.link.family}`, label: m.safety.linkFamily(t.familyName(h.link.family)) }
                : { to: `/apparatus/${h.link.apparatus}`, label: t.name(h.link.apparatus) };
            return (
              <section key={h.id} className="card hazard">
                <h3>{text.title}</h3>
                <ul className="list">
                  {text.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <Link className="more" to={link.to}>
                  {link.label} →
                </Link>
              </section>
            );
          })}
        </div>
      </section>

      <section className="sec">
        <h2>{m.safety.incidents}</h2>
        <div className="incidents">
          {s.incidents.map((it) => (
            <section key={it.title} className="card incident">
              <h3>{it.title}</h3>
              <div className="incident-body">
                <div>
                  <h4 className="ok">{m.safety.doNow}</h4>
                  <ol className="list">
                    {it.doNow.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="warn">{m.safety.never}</h4>
                  <ul className="list">
                    {it.never.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="sec">
        <h2>{m.safety.after}</h2>
        <ol className="steps two-col">
          {s.after.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
