import type { CSSProperties } from 'react';
import type { Chapter, ExamFormat } from '../../courses/types';
import { STRINGS, formatSource } from '../../strings';
import { chapterShortName } from '../../utils/chapters';

interface Props {
  chapters: readonly Chapter[];
  format: ExamFormat;
}

// What the next exam will look like, from the latest one: each chapter with its points, what
// it asks and its warning, then the rules. Read once before studying, so it opens Overview.
export default function ExamFormatCard({ chapters, format }: Props) {
  if (!format.chapters.length) return null;
  const chapter = (key: string) => chapters.find((c) => c.key === key);
  const source = [format.latestSession, format.latestDate].filter(Boolean).join(' · ');
  return (
    <section className="format-card" aria-labelledby="format-title">
      <header className="format-card-head">
        <h2 id="format-title">{STRINGS.formatTitle}</h2>
        {source && <small>{formatSource(source)}</small>}
      </header>
      <ul className="format-rows">
        {format.chapters.map((ch) => {
          const known = chapter(ch.key);
          return (
            <li
              key={ch.key}
              className="format-row"
              style={{ '--c': known?.color ?? 'var(--muted)' } as CSSProperties}
            >
              <span className="format-points">
                {ch.points}
                <small>{STRINGS.topPoints}</small>
              </span>
              <b className="format-name">
                {known ? chapterShortName(known.label) : `${STRINGS.formatChapter} ${ch.key}`}
              </b>
              <span className="format-desc">{ch.description}</span>
              {ch.warning && <span className="format-warning">{ch.warning}</span>}
            </li>
          );
        })}
      </ul>
      {format.badges.length > 0 && (
        <ul className="format-rules">
          {format.badges.map((b) => (
            <li key={b.label} className={b.variant === 'accent' ? 'is-accent' : undefined}>
              {b.label}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
