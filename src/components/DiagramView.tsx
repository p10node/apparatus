import { useMemo } from 'react';
import type { Diagram } from '../data/types.ts';
import { assemble, noteWidth } from '../engine/assemble.ts';
import type { ResolvedLink } from '../engine/assemble.ts';

interface Props {
  diagram: Diagram;
  /** Key of the highlighted part. */
  active?: string | null;
  onActive?: (key: string | null) => void;
  onPick?: (key: string) => void;
  /** Show the number tags. */
  tags?: boolean;
  /** Show the text notes. */
  notes?: boolean;
  className?: string;
  title?: string;
}

function Link({ l }: { l: ResolvedLink }) {
  const dash = l.link.dashed ? ' dash' : '';
  switch (l.link.kind) {
    case 'hose':
      return (
        <g className="lk">
          <path className="hose-o" d={l.d} />
          <path className="hose" d={l.d} />
        </g>
      );
    case 'wire':
      return (
        <g className="lk">
          <path className={`wire wire-${l.link.tone ?? 'black'}${dash}`} d={l.d} />
          {l.link.dots?.map(([x, y]) => (
            <circle key={`${x}-${y}`} className="sd" cx={x} cy={y} r={2.6} />
          ))}
        </g>
      );
    case 'string':
      return <path className={`th${dash}`} d={l.d} />;
    case 'ray':
      return (
        <g className="lk">
          <path className={`ray${dash}`} d={l.d} />
          {l.arrow && (
            <polygon
              className="ac"
              points="5,0 -4,-3.6 -4,3.6"
              transform={`translate(${l.arrow.x} ${l.arrow.y}) rotate(${l.arrow.dir})`}
            />
          )}
        </g>
      );
    case 'clamp':
    case 'ring': {
      const b = l.band!;
      const boss = l.boss!;
      return (
        <g className="lk">
          <path className="bar" d={l.d} />
          <rect className="mt" x={boss[0] - 7} y={boss[1] - 8} width={14} height={16} rx={2} />
          <circle className="sd" cx={boss[0]} cy={boss[1]} r={1.8} />
          {l.link.kind === 'ring' ? (
            <ellipse className="ln w3" cx={b.x} cy={b.y} rx={b.r + 5} ry={4.5} />
          ) : (
            <rect
              className="mt"
              x={-(b.r + 3)}
              y={-3.5}
              width={(b.r + 3) * 2}
              height={7}
              rx={2}
              transform={`translate(${b.x} ${b.y}) rotate(${b.dir})`}
            />
          )}
        </g>
      );
    }
  }
}

/** Draws an assembly diagram. The positions of the parts are computed by src/engine/assemble.ts from the declared connections. */
export function DiagramView({ diagram, active, onActive, onPick, tags = true, notes = true, className, title }: Props) {
  const asm = useMemo(() => assemble(diagram), [diagram]);
  const { box } = asm;
  const interactive = !!(onActive || onPick);
  return (
    <svg
      className={`g diagram ${className ?? ''}`}
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={title}
    >
      {diagram.bench != null && (
        <g className="bench">
          <line x1={box.x + 4} y1={diagram.bench} x2={box.x + box.w - 4} y2={diagram.bench} />
        </g>
      )}
      {asm.links
        .filter((l) => l.link.kind === 'string')
        .map((l, i) => (
          <Link key={`s${i}`} l={l} />
        ))}
      {asm.parts.map((p) => (
        <g
          key={p.part.key}
          className={`part${active === p.part.key ? ' on' : ''}${interactive ? ' hit' : ''}`}
          transform={p.transform}
          onMouseEnter={onActive ? () => onActive(p.part.key) : undefined}
          onMouseLeave={onActive ? () => onActive(null) : undefined}
          onClick={onPick ? () => onPick(p.part.key) : undefined}
        >
          <p.glyph.Draw {...p.part.props} />
        </g>
      ))}
      {asm.links
        .filter((l) => l.link.kind !== 'string')
        .map((l, i) => (
          <Link key={i} l={l} />
        ))}
      {notes &&
        (diagram.notes ?? []).map((n, i) => (
          <g key={i} className="note">
            {n.arrowTo && (
              <NoteArrow from={n.at} to={n.arrowTo} align={n.align ?? 'start'} length={noteWidth(n.text)} />
            )}
            <text x={n.at[0]} y={n.at[1]} textAnchor={n.align ?? 'start'}>
              {n.text ?? ''}
            </text>
          </g>
        ))}
      {tags &&
        asm.parts
          .filter((p) => p.index > 0)
          .map((p) => (
            <g
              key={p.part.key}
              className={`tag${active === p.part.key ? ' on' : ''}`}
              transform={`translate(${p.tag[0]} ${p.tag[1]})`}
              onMouseEnter={onActive ? () => onActive(p.part.key) : undefined}
              onMouseLeave={onActive ? () => onActive(null) : undefined}
              onClick={onPick ? () => onPick(p.part.key) : undefined}
            >
              <circle r={8.5} />
              <text textAnchor="middle" dominantBaseline="central">
                {p.index}
              </text>
            </g>
          ))}
      {asm.errors.length > 0 && (
        <text className="diagram-error" x={box.x + 8} y={box.y + 14}>
          {asm.errors[0]}
        </text>
      )}
    </svg>
  );
}

function NoteArrow({
  from,
  to,
  align,
  length,
}: {
  from: [number, number];
  to: [number, number];
  align: 'start' | 'middle' | 'end';
  length: number;
}) {
  // The arrow starts from the edge of the text nearest to its target.
  const left = align === 'end' ? from[0] - length : align === 'middle' ? from[0] - length / 2 : from[0];
  const right = left + length;
  const sx = to[0] < left ? left - 4 : to[0] > right ? right + 4 : Math.max(left, Math.min(right, to[0]));
  const sy = to[0] < left || to[0] > right ? from[1] - 3 : to[1] < from[1] ? from[1] - 11 : from[1] + 4;
  const dir = (Math.atan2(to[1] - sy, to[0] - sx) * 180) / Math.PI;
  return (
    <>
      <line x1={sx} y1={sy} x2={to[0]} y2={to[1]} />
      <polygon points="0,0 -6,-2.6 -6,2.6" transform={`translate(${to[0]} ${to[1]}) rotate(${dir})`} />
    </>
  );
}
