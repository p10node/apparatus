import type { GlyphProps } from '../data/types.ts';
import { getGlyph } from '../glyphs/index.ts';

interface Props {
  id: string;
  /** Margin around the drawing, in glyph units. */
  pad?: number;
  props?: GlyphProps;
  className?: string;
  /** Mark the anchors (used on the dev page and the detail page). */
  showAnchors?: boolean | string[];
  activeAnchor?: string | null;
  title?: string;
}

/** Draws one glyph on its own, scaled to fit its container. */
export function GlyphView({ id, pad = 8, props, className, showAnchors, activeAnchor, title }: Props) {
  const g = getGlyph(id);
  if (!g) {
    return (
      <svg className={`g ${className ?? ''}`} viewBox="0 0 60 60" role="img" aria-label={title ?? id}>
        <rect className="th" x={8} y={8} width={44} height={44} rx={6} strokeDasharray="4 4" />
        <path className="th" d="M22,22 L38,38 M38,22 L22,38" />
      </svg>
    );
  }
  const names = showAnchors === true ? Object.keys(g.anchors) : Array.isArray(showAnchors) ? showAnchors : [];
  return (
    <svg
      className={`g ${className ?? ''}`}
      viewBox={`${-pad} ${-pad} ${g.w + pad * 2} ${g.h + pad * 2}`}
      role="img"
      aria-label={title ?? id}
      preserveAspectRatio="xMidYMid meet"
    >
      <g.Draw {...props} />
      {names.map((name, i) => {
        const a = g.anchors[name];
        if (!a) return null;
        const on = activeAnchor === name;
        return (
          <g key={name} className={`port-dot${on ? ' on' : ''}`} data-anchor={name}>
            <circle cx={a.x} cy={a.y} r={on ? 6.5 : 5} />
            <text x={a.x} y={a.y} textAnchor="middle" dominantBaseline="central">
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
