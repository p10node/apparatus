import { useSearchParams } from 'react-router-dom';
import { APPARATUS, APPARATUS_IDS } from '../data/apparatus/index.ts';
import { getGlyph } from '../glyphs/index.ts';
import { GlyphView } from '../components/GlyphView.tsx';

/**
 * Drawing check page: /dev/glyphs  or  /dev/glyphs?c=electricity,optics  or  ?ids=beaker,burette
 * Shows every glyph with a numbered dot at each anchor, and lists the ports that have no anchor in the glyph.
 */
export function DevGlyphs() {
  const [q] = useSearchParams();
  const cats = q.get('c')?.split(',');
  const only = q.get('ids')?.split(',');
  const level = q.get('level') ? Number(q.get('level')) : undefined;
  const ids = APPARATUS_IDS.filter((id) => {
    if (only) return only.includes(id);
    if (cats) return cats.includes(APPARATUS[id].category);
    return true;
  });
  return (
    <div className="dev-grid">
      {ids.map((id) => {
        const g = getGlyph(id);
        const ports = APPARATUS[id].ports.map((p) => p.id);
        const missing = g ? ports.filter((p) => !g.anchors[p]) : ports;
        return (
          <div key={id} className={`dev-cell${g ? '' : ' missing'}`}>
            <GlyphView id={id} showAnchors props={{ level, on: true }} />
            <b>{id}</b>
            <i>
              {g ? `${g.w}×${g.h}` : 'no glyph'}
              {missing.length ? ` · missing anchors: ${missing.join(', ')}` : ''}
            </i>
          </div>
        );
      })}
    </div>
  );
}
