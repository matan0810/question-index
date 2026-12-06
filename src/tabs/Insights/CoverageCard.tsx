import { useState, type PointerEvent } from 'react';
import InsightCard from '../../components/ui/InsightCard';
import { STRINGS, coverageAt, coveragePast, coveragePoint, coverageSub } from '../../strings';
import type { Backtest } from '../../utils/backtest';
import { nearestStep } from '../../utils/chart';
import type { CoverageStep } from '../../utils/insights';

const W = 520;
const H = 150;
const PAD = 12;
// The points always marked: the usual answers to "how much is enough".
const MARKS = [10, 20];

interface Props {
  /** The topics, most valuable first, each with the share of the points covered up to it. */
  steps: readonly CoverageStep[];
  /** Opens the Questions tab on these topics. */
  openTopics: (topics: readonly string[]) => void;
  /** How the most frequent topics did in past years, over the whole course. */
  past: Backtest | null;
}

// How much of the exam a student covers by learning the most valuable topics first. Drawn
// from the start side, like the reading: one topic, then more. The marked points, and the
// point under the pointer, open the questions of their topics.
export default function CoverageCard({ steps, openTopics, past }: Props) {
  const n = steps.length;
  // The point under the pointer, besides the fixed ones; none when the pointer is away.
  const [hover, setHover] = useState<number | null>(null);
  const share = (i: number) => steps[i - 1]?.share ?? 0;
  const x = (i: number) => W - PAD - ((i - 1) / Math.max(1, n - 1)) * (W - 2 * PAD);
  const y = (v: number) => H - PAD - v * (H - 2 * PAD - 14);
  const line = steps
    .map((s, i) => `${i ? 'L' : 'M'}${x(i + 1).toFixed(1)} ${y(s.share).toFixed(1)}`)
    .join('');
  const area = `${line}L${x(n).toFixed(1)} ${H - PAD}L${x(1).toFixed(1)} ${H - PAD}Z`;
  const pct = (i: number) => Math.round(share(i) * 100);
  const marks = MARKS.filter((k) => k < n);
  const open = (k: number) => openTopics(steps.slice(0, k).map((s) => s.topic));
  // Where a point sits, as a share of the figure, for the buttons laid over the drawing.
  const place = (k: number) =>
    ({
      insetInlineEnd: `${((W - x(k)) / W) * 100}%`,
      top: `${(y(share(k)) / (H + 18)) * 100}%`,
    }) as const;

  // The plot runs from its start side (the right, in Hebrew) to the left.
  const follow = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const fromStart = (box.right - e.clientX) / box.width;
    setHover(nearestStep((fromStart - PAD / W) / ((W - 2 * PAD) / W), n));
  };
  const point = (k: number, live: boolean) => (
    <g key={live ? 'hover' : k} className={live ? 'coverage-hover' : undefined}>
      <line x1={x(k)} x2={x(k)} y1={y(share(k))} y2={H - PAD} className="coverage-mark" />
      <circle cx={x(k)} cy={y(share(k))} r={live ? 5 : 4} className="coverage-dot" />
      <text
        x={Math.min(W - PAD - 30, Math.max(PAD + 30, x(k)))}
        y={y(share(k)) - 10}
        textAnchor="middle"
        className="coverage-value"
      >
        {live ? coveragePoint(k, pct(k)) : `${pct(k)}%`}
      </text>
    </g>
  );

  return (
    <InsightCard
      icon="curve"
      tone="var(--done-text)"
      title={STRINGS.coverageTitle}
      info={STRINGS.infoCoverage}
      sub={coverageSub(pct(10), n > 20 ? pct(20) : null)}
    >
      <figure className="coverage">
        <div className="coverage-plot">
          <svg
            viewBox={`0 0 ${W} ${H + 18}`}
            role="img"
            aria-label={coverageSub(pct(10), n > 20 ? pct(20) : null)}
            onPointerMove={follow}
            onPointerLeave={() => setHover(null)}
            onClick={() => hover !== null && open(hover)}
          >
            <path d={area} className="coverage-area" />
            <path d={line} className="coverage-line" />
            {marks.filter((k) => k !== hover).map((k) => point(k, false))}
            {hover !== null && point(hover, true)}
            {[1, ...marks, n].map((k) => (
              <text key={k} x={x(k)} y={H + 12} textAnchor="middle" className="coverage-tick">
                {k}
              </text>
            ))}
          </svg>
          {/* The fixed points are real buttons over the drawing, so the keyboard reaches them. */}
          {marks.map((k) => (
            <button
              key={k}
              type="button"
              className="coverage-point"
              style={place(k)}
              aria-label={`${coverageAt(k, pct(k))}: ${STRINGS.coverageOpen}`}
              title={`${coverageAt(k, pct(k))}: ${STRINGS.coverageOpen}`}
              onClick={() => open(k)}
            />
          ))}
        </div>
        <figcaption>{STRINGS.coverageAxis}</figcaption>
      </figure>
      {past && (
        <p className="coverage-past">
          {coveragePast(past.topics, Math.round(past.share * 100), past.forEnough)}
        </p>
      )}
    </InsightCard>
  );
}
