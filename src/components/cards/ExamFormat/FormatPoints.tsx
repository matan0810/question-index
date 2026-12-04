import type { CSSProperties } from 'react';
import type { Chapter, ExamFormat } from '../../../courses/types';
import { STRINGS } from '../../../strings';

interface Props {
  chapters: readonly Chapter[];
  format: ExamFormat;
}

// One bar split by the points of each chapter, and a legend that names them.
export default function FormatPoints({ chapters, format }: Props) {
  const colour = (key: string) => chapters.find((c) => c.key === key)?.color ?? 'var(--muted)';
  return (
    <div className="format-points">
      <div className="format-points-bar" aria-hidden="true">
        {format.chapters.map((ch) => (
          <i key={ch.key} style={{ flexGrow: ch.points, background: colour(ch.key) }} />
        ))}
      </div>
      <ul className="format-points-legend">
        {format.chapters.map((ch) => (
          <li key={ch.key} style={{ '--c': colour(ch.key) } as CSSProperties}>
            {STRINGS.formatChapter} {ch.key}׳ <b>{ch.points}</b> · {ch.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
