import type { CSSProperties } from 'react';

/** More bars than this would not fit a phone; the list below has them all. */
const SHOWN = 7;

interface Props {
  /** The grades with their dates, the oldest first. */
  scores: readonly { id: string; score: number; date: string }[];
}

// The grades over time, the last one marked. The list under it says the same in words, so a
// screen reader skips it.
export default function ScoreChart({ scores }: Props) {
  if (scores.length < 2) return null;
  return (
    <div className="score-chart" aria-hidden="true">
      {scores.slice(-SHOWN).map(({ id, score, date }) => (
        <div key={id}>
          <b>{score}</b>
          <i style={{ '--share': score / 100 } as CSSProperties} />
          <span>{date}</span>
        </div>
      ))}
    </div>
  );
}
