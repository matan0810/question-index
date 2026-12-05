import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { Exam } from '../../courses/types';
import {
  STRINGS,
  examTitle,
  hoursText,
  practisedText,
  sectionText,
  sessionName,
} from '../../strings';
import { chapterWeights, examProgress, paperSections } from '../../utils/examPaper';
import { examLecturerLabel } from '../../utils/lecturers';
import { examSemesterLabel } from '../../utils/sessions';
import PaperQuestion, { type PaperContext } from './PaperQuestion';

interface Props extends PaperContext {
  exam: Exam;
  next: Exam | null;
  onOpen: (code: string) => void;
  /** On a phone: back to the list. */
  onBack: (() => void) | null;
}

// One exam as it was handed out: its sections and questions, what each chapter was worth,
// and in study mode how far the student got.
export default function ExamPaper({ exam, next, onOpen, onBack, ...ctx }: Props) {
  const sections = useMemo(() => paperSections(exam), [exam]);
  const ref = useRef<HTMLElement>(null);
  // A newly opened exam starts at its top, when the page had been scrolled past it.
  useEffect(() => {
    const top = ref.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) ref.current?.scrollIntoView({ block: 'start' });
  }, [exam.code]);
  const weights = [...chapterWeights(exam)];
  const total = weights.reduce((s, [, w]) => s + w, 0);
  const progress = ctx.study && examProgress(exam, ctx.study.isDone, ctx.study.hasLabel);
  const meta = [
    exam.date,
    examLecturerLabel(exam),
    exam.duration_hours !== undefined && hoursText(exam.duration_hours),
  ].filter(Boolean);

  return (
    <article ref={ref} className="exam-paper" aria-labelledby={`paper-${exam.code}`}>
      {onBack && (
        <button type="button" className="text-button paper-back" onClick={onBack}>
          <Icon name="chevronStart" size={15} />
          {STRINGS.examsBack}
        </button>
      )}
      <header className="paper-head">
        <div>
          <h2 id={`paper-${exam.code}`}>
            {examTitle(exam.year, sessionName(exam.moed), examSemesterLabel(exam))}
          </h2>
          <p className="paper-meta">
            {meta.join(' · ')}
            {exam.verified && (
              <span className="paper-verified">
                <Icon name="check" size={13} />
                {STRINGS.examsVerified}
              </span>
            )}
          </p>
        </div>
        {next && (
          <button
            type="button"
            className="text-button paper-next"
            onClick={() => onOpen(next.code)}
          >
            {STRINGS.examsNext}
            <Icon name="chevronEnd" size={15} />
          </button>
        )}
      </header>
      {total > 0 && (
        <span className="paper-chapters" aria-hidden="true">
          {weights.map(([chapter, w]) => (
            <i
              key={chapter}
              style={{ flexGrow: w, '--c': ctx.chapterColor(chapter) } as CSSProperties}
            />
          ))}
        </span>
      )}
      {progress && progress.total > 0 && progress.done + progress.hard + progress.later > 0 && (
        <p className="paper-progress">
          <b>{practisedText(progress.done, progress.total)}</b>
          <span className="paper-progress-bar" aria-hidden="true">
            <i style={{ inlineSize: `${(progress.done / progress.total) * 100}%` }} />
          </span>
          {progress.hard > 0 && (
            <span className="paper-count is-hard">
              {progress.hard} {STRINGS.studyHard}
            </span>
          )}
          {progress.later > 0 && (
            <span className="paper-count is-later">
              {progress.later} {STRINGS.studyLater}
            </span>
          )}
        </p>
      )}
      {sections.map((section, i) => (
        <section key={section.name ?? `rest-${i}`} className="paper-section">
          {(sections.length > 1 || section.choose !== undefined) && (
            <h3>
              {section.name && <b>{section.name}</b>}
              <span>{sectionText(section.choose, section.questions.length, section.points)}</span>
            </h3>
          )}
          <ol className="paper-questions">
            {section.questions.map((q) => (
              <PaperQuestion key={q.id} exam={exam} question={q} {...ctx} />
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
