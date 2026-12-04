import type { Chapter, ExamFormat as Format } from '../../../courses/types';
import { PHONE_QUERY, useMediaQuery } from '../../../hooks/useMediaQuery';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import FormatPoints from './FormatPoints';

interface Props {
  chapters: readonly Chapter[];
  format: Format;
}

// The latest exam's shape: points per chapter and its rules. On a phone it folds to one
// line, so the tabs are on the first screen.
export default function ExamFormat({ chapters, format }: Props) {
  const phone = useMediaQuery(PHONE_QUERY);
  const meta = [format.latestSession, format.latestDate, format.lecturer]
    .filter(Boolean)
    .join(' · ');
  const head = (
    <>
      <span className="exam-format-icon">
        <Icon name="document" size={20} />
      </span>
      <span className="exam-format-title">
        <b>{STRINGS.formatTitle}</b>
        <span>{meta}</span>
      </span>
    </>
  );
  const body = (
    <>
      <FormatPoints chapters={chapters} format={format} />
      <ul className="exam-format-rules">
        {format.badges.map((b) => (
          <li key={b.label}>{b.label}</li>
        ))}
      </ul>
    </>
  );
  if (phone)
    return (
      <details className="exam-format is-folded">
        <summary>
          {head}
          <Icon name="chevronDown" size={18} className="exam-format-caret" />
        </summary>
        <div className="exam-format-body">{body}</div>
      </details>
    );
  return (
    <section className="exam-format" aria-label={STRINGS.formatTitle}>
      <div className="exam-format-head">{head}</div>
      {body}
    </section>
  );
}
