import { APPARATUS_IDS, byDomain } from '../data/apparatus/index.ts';
import { FAMILIES } from '../data/families.ts';
import { SETUPS, getSetup } from '../data/setups/index.ts';
import { DOMAIN_ORDER } from '../data/taxonomy.ts';
import { useI18n } from '../i18n/context.tsx';
import { Link } from '../i18n/routing.tsx';
import { Rich } from '../components/Rich.tsx';
import { ApparatusCard, SetupCard } from '../components/Cards.tsx';
import { DiagramView } from '../components/DiagramView.tsx';
import { SearchBox } from '../components/SearchBox.tsx';
import { Thumb } from '../components/Thumb.tsx';

const FEATURED_SETUPS = ['simple-distillation', 'titration', 'vacuum-filtration', 'ohms-law', 'lens-focal-length', 'microscope-observation'];
const FEATURED_APPARATUS = ['round-bottom-flask', 'liebig-condenser', 'burette', 'separatory-funnel', 'bunsen-burner', 'multimeter', 'microscope', 'optical-bench'];
const DOMAIN_ICON = { chemistry: 'erlenmeyer', physics: 'ammeter', biology: 'microscope', general: 'balance' } as const;

export function Home() {
  const t = useI18n();
  const { m } = t;
  const heroDef = getSetup('simple-distillation');
  const hero = heroDef && t.setup(heroDef);
  const heroName = heroDef ? t.setupName(heroDef.id) : '';
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <p className="eyebrow">{m.home.eyebrow}</p>
            <h1>{m.home.title}</h1>
            <p className="lede">{m.home.lede}</p>
            <SearchBox large />
            <ul className="stats">
              <li>
                <Link to="/apparatus">
                  <b>{APPARATUS_IDS.length}</b> {m.home.stats.apparatus(APPARATUS_IDS.length)}
                </Link>
              </li>
              <li>
                <Link to="/connections">
                  <b>{FAMILIES.length}</b> {m.home.stats.families(FAMILIES.length)}
                </Link>
              </li>
              <li>
                <Link to="/setups">
                  <b>{SETUPS.length}</b> {m.home.stats.setups(SETUPS.length)}
                </Link>
              </li>
            </ul>
          </div>
          {hero && (
            <Link className="hero-fig" to={`/setups/${hero.id}`} title={heroName}>
              <DiagramView diagram={hero.diagram} notes={false} title={heroName} />
              <span className="fig-cap">{m.home.heroCaption(heroName)}</span>
            </Link>
          )}
        </div>
      </section>

      <section className="wrap band">
        <h2 className="h-sec">{m.home.tiersTitle}</h2>
        <div className="tiers">
          <Link className="tier" to="/apparatus">
            <span className="tier-no">1</span>
            <h3>{m.home.tier1.title}</h3>
            <p>
              <Rich text={m.home.tier1.body} />
            </p>
            <span className="more">{m.home.tier1.more}</span>
          </Link>
          <Link className="tier" to="/connections">
            <span className="tier-no">2</span>
            <h3>{m.home.tier2.title}</h3>
            <p>{m.home.tier2.body(FAMILIES.length)}</p>
            <span className="more">{m.home.tier2.more}</span>
          </Link>
          <Link className="tier" to="/setups">
            <span className="tier-no">3</span>
            <h3>{m.home.tier3.title}</h3>
            <p>{m.home.tier3.body}</p>
            <span className="more">{m.home.tier3.more}</span>
          </Link>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="h-sec">{m.home.byDomain}</h2>
        <div className="domains">
          {DOMAIN_ORDER.map((d) => (
            <Link key={d} className={`card domain d-${d}`} to={`/apparatus?d=${d}`}>
              <Thumb id={DOMAIN_ICON[d]} />
              <span>
                <strong>{m.domains[d].name}</strong>
                <span className="meta">{m.home.domainCount(byDomain(d).length)}</span>
                <span className="blurb">{m.domains[d].blurb}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap band">
        <div className="h-row">
          <h2 className="h-sec">{m.home.featuredSetups}</h2>
          <Link className="more" to="/setups">
            {m.home.allSetups(SETUPS.length)}
          </Link>
        </div>
        <div className="grid-setups">
          {FEATURED_SETUPS.map((id) => {
            const s = getSetup(id);
            return s ? <SetupCard key={id} setup={s} /> : null;
          })}
        </div>
      </section>

      <section className="wrap band">
        <div className="h-row">
          <h2 className="h-sec">{m.home.featuredApparatus}</h2>
          <Link className="more" to="/apparatus">
            {m.home.allApparatus(APPARATUS_IDS.length)}
          </Link>
        </div>
        <div className="grid-apparatus">
          {FEATURED_APPARATUS.map((id) => (
            <ApparatusCard key={id} id={id} showCategory />
          ))}
        </div>
      </section>

      <section className="wrap band">
        <Link className="safety-strip" to="/safety">
          <Thumb id="safety-goggles" />
          <span>
            <strong>{m.home.safety.strong}</strong>
            <span>{m.home.safety.body}</span>
          </span>
          <span className="more">{m.home.safety.more}</span>
        </Link>
      </section>
    </>
  );
}
