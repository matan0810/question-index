import { STRINGS, coverageSub } from '../../strings';
import InsightCard from '../../components/ui/InsightCard';

const W = 520;
const H = 150;
const PAD = 12;
const MARKS = [10, 20];

interface Props {
  /** Share of the points covered by the k most valuable topics, k = 1 … every topic. */
  curve: readonly number[];
}

// How much of the exam a student covers by learning the most valuable topics first. Drawn
// from the start side, like the reading: one topic, then more.
export default function CoverageCard({ curve }: Props) {
  const n = curve.length;
  const x = (k: number) => W - PAD - ((k - 1) / Math.max(1, n - 1)) * (W - 2 * PAD);
  const y = (v: number) => H - PAD - v * (H - 2 * PAD - 14);
  const line = curve
    .map((v, i) => `${i ? 'L' : 'M'}${x(i + 1).toFixed(1)} ${y(v).toFixed(1)}`)
    .join('');
  const area = `${line}L${x(n).toFixed(1)} ${H - PAD}L${x(1).toFixed(1)} ${H - PAD}Z`;
  const marks = MARKS.filter((k) => k < n);
  const at = (k: number) => Math.round((curve[k - 1] ?? 0) * 100);
  const k10 = at(10);
  const k20 = n > 20 ? at(20) : null;

  return (
    <InsightCard
      icon="curve"
      tone="var(--done-text)"
      title={STRINGS.coverageTitle}
      info={STRINGS.infoCoverage}
      sub={coverageSub(k10, k20)}
    >
      <figure className="coverage">
        <svg viewBox={`0 0 ${W} ${H + 18}`} role="img" aria-label={coverageSub(k10, k20)}>
          <path d={area} className="coverage-area" />
          <path d={line} className="coverage-line" />
          {marks.map((k) => (
            <g key={k}>
              <line
                x1={x(k)}
                x2={x(k)}
                y1={y(curve[k - 1] ?? 0)}
                y2={H - PAD}
                className="coverage-mark"
              />
              <circle cx={x(k)} cy={y(curve[k - 1] ?? 0)} r={4} className="coverage-dot" />
              <text
                x={x(k)}
                y={y(curve[k - 1] ?? 0) - 9}
                textAnchor="middle"
                className="coverage-value"
              >
                {at(k)}%
              </text>
            </g>
          ))}
          {[1, ...marks, n].map((k) => (
            <text key={k} x={x(k)} y={H + 12} textAnchor="middle" className="coverage-tick">
              {k}
            </text>
          ))}
        </svg>
        <figcaption>{STRINGS.coverageAxis}</figcaption>
      </figure>
    </InsightCard>
  );
}
