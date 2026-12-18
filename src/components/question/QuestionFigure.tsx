import { useId } from 'react';
import type { Figure, FigureMark } from '../../courses/types';
import { edgePath, linePath, nodeRadius } from '../../utils/figure';
import MathText from './MathText';

type NodeMark = Extract<FigureMark, { kind: 'node' }>;

// A label's box, in the figure's units, centred on its point: wide enough for a formula.
const LABEL_W = 140;
const LABEL_H = 40;

// The paper's drawing, redrawn: lines in the text's colour, labels set like the text, so it
// is sharp at any size and follows the theme. Screen readers get its description.
export default function QuestionFigure({ figure }: { figure: Figure }) {
  const arrow = `fig-arrow-${useId().replace(/:/g, '')}`;
  const nodes = new Map<string, NodeMark>();
  for (const m of figure.marks) if (m.kind === 'node') nodes.set(m.id, m);
  const mark = (m: FigureMark, i: number) => {
    switch (m.kind) {
      case 'node':
        return (
          <g key={i}>
            <circle
              cx={m.at[0]}
              cy={m.at[1]}
              r={nodeRadius(m)}
              className={m.dot ? 'figure-dot' : 'figure-ring'}
            />
            {m.label && label(m.at, m.label, i)}
          </g>
        );
      case 'edge': {
        const from = nodes.get(m.from);
        const to = nodes.get(m.to);
        if (!from || !to) return null;
        return (
          <path
            key={i}
            d={edgePath(from, to, m.bend)}
            className={m.dashed ? 'figure-line is-dashed' : 'figure-line'}
            markerEnd={m.arrow ? `url(#${arrow})` : undefined}
          />
        );
      }
      case 'line':
        return (
          <path
            key={i}
            d={linePath(m.points)}
            className={m.dashed ? 'figure-line is-dashed' : 'figure-line'}
          />
        );
      case 'text':
        return label(m.at, m.text, i);
    }
  };
  return (
    <figure className="question-figure">
      <svg
        viewBox={`0 0 ${figure.width} ${figure.height}`}
        style={{ maxInlineSize: `${figure.width * 1.1}px` }}
        role="img"
        aria-label={figure.label}
      >
        <defs>
          <marker
            id={arrow}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" className="figure-arrow" />
          </marker>
        </defs>
        {figure.marks.map(mark)}
      </svg>
    </figure>
  );
}

function label(at: readonly [number, number], text: string, key: number) {
  return (
    <foreignObject
      key={`label-${key}`}
      x={at[0] - LABEL_W / 2}
      y={at[1] - LABEL_H / 2}
      width={LABEL_W}
      height={LABEL_H}
      aria-hidden="true"
    >
      <div className="figure-label">
        <MathText>{text}</MathText>
      </div>
    </foreignObject>
  );
}
