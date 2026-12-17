import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { Chapter, ExamFormat } from '../../courses/types';
import { useAddressedPanel } from '../../hooks/useAddressedPanel';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import { STRINGS, formatSource, hoursText } from '../../strings';
import { chapterShortName } from '../../utils/chapters';
import FormatPicker from './FormatPicker';

/** The address of "who teaches you?" (`?format=1`): Back closes it. */
export const FORMAT_PARAM = 'format';

interface Props {
  chapters: readonly Chapter[];
  format: ExamFormat;
  /** Where the format depends on the lecturer: who sets the student's exam. */
  choice?: ExamFormatChoice;
  /** The course's id, as in its address. */
  course: string;
}

// What the next exam will look like, from the latest one or the lecturer the student chose:
// each chapter with its points, what it asks and its warning, then the rules. Read once before
// studying, so it opens Overview. Where the lecturer matters, their name opens the choice.
export default function ExamFormatCard({ chapters, format, choice, course }: Props) {
  const picker = useAddressedPanel(FORMAT_PARAM);
  if (!format.chapters.length) return null;
  const chapter = (key: string) => chapters.find((c) => c.key === key);
  const source = [format.latestSession, format.latestDate].filter(Boolean).join(' · ');
  return (
    <section className="format-card" aria-labelledby="format-title">
      <header className="format-card-head">
        <div>
          <h2 id="format-title">{STRINGS.formatTitle}</h2>
          {source && <small>{formatSource(source)}</small>}
        </div>
        {choice && (
          <button
            type="button"
            className="format-lecturer"
            aria-label={`${STRINGS.formatChange}: ${choice.name}`}
            onClick={picker.show}
          >
            {choice.name}
            <Icon name="chevronDown" size={14} />
          </button>
        )}
      </header>
      <ul className="format-rows">
        {format.chapters.map((ch) => {
          // A part of the paper has its own name and no chapter's colour.
          const known = ch.label === undefined ? chapter(ch.key) : undefined;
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
                {ch.label ??
                  (known ? chapterShortName(known.label) : `${STRINGS.formatChapter} ${ch.key}`)}
              </b>
              <span className="format-desc">{ch.description}</span>
              {ch.warning && <span className="format-warning">{ch.warning}</span>}
            </li>
          );
        })}
      </ul>
      <ul className="format-rules">
        {format.badges.map((b) => (
          <li key={b.label} className={b.variant === 'accent' ? 'is-accent' : undefined}>
            {b.label}
          </li>
        ))}
        <li>{hoursText(format.shape.hours)}</li>
      </ul>
      {choice && picker.open && (
        <FormatPicker course={course} choice={choice} onClose={picker.close} />
      )}
    </section>
  );
}
