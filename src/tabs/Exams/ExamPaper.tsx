import { useEffect, useMemo, useRef, useState, type CSSProperties, useContext } from 'react';
import Icon from '../../components/ui/Icon';
import { CoveringContext } from '../../context/covering';
import ReservedTag from '../../components/ui/ReservedTag';
import type { Exam } from '../../courses/types';
import {
  STRINGS,
  chapterShare,
  examTitle,
  hoursText,
  practisedText,
  sectionText,
  sessionName,
} from '../../strings';
import {
  chapterWeights,
  examProgress,
  paperSections,
  weighsByPoints,
  type ExamNeighbours,
} from '../../utils/examPaper';
import { examSemesterLabel } from '../../utils/sessions';
import PaperPager from './PaperPager';
import PaperQuestion, { type PaperContext } from './PaperQuestion';

interface Props extends PaperContext {
  exam: Exam;
  neighbours: ExamNeighbours;
  onOpen: (code: string) => void;
  /** On a phone: back to the list. */
  onBack: (() => void) | null;
  /** Kept clean for a practice exam. */
  reserved: boolean;
}

// One exam as it was handed out: its sections and questions, what each chapter was worth,
// and in study mode how far the student got.
export default function ExamPaper(props: Props) {
  const { exam, neighbours, onOpen, onBack, reserved, ...ctx } = props;
  const sections = useMemo(() => paperSections(exam), [exam]);
  const ref = useRef<HTMLElement>(null);
  // The last reserved exam whose questions were shown. Not saved: a reload covers it again.
  const [shown, setShown] = useState<string | null>(null);
  const covered = useContext(CoveringContext) && reserved && shown !== exam.code;
  const coverable = useContext(CoveringContext) && reserved;
  // A newly opened exam starts at its top, when the page had been scrolled past it.
  useEffect(() => {
    const top = ref.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) ref.current?.scrollIntoView({ block: 'start' });
  }, [exam.code]);
  const weights = [...chapterWeights(exam)];
  const byPoints = weighsByPoints(exam);
  const progress = ctx.study && examProgress(exam, ctx.study.isDone, ctx.study.hasLabel);
  const meta = [
    exam.date,
    exam.lecturers?.join(', '),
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
            {exam.verified && (
              <span
                className="paper-verified"
                role="img"
                aria-label={STRINGS.examsVerified}
                title={STRINGS.examsVerified}
              >
                <Icon name="check" size={14} />
              </span>
            )}
            {reserved && <ReservedTag />}
          </h2>
          <p className="paper-meta">{meta.join(' · ')}</p>
        </div>
        <PaperPager {...neighbours} onOpen={onOpen} compact />
      </header>
      {covered && (
        <div className="paper-covered">
          <span className="covered-note">
            <Icon name="lock" size={15} />
            {STRINGS.coveredExam}
          </span>
          <button type="button" className="pill-button" onClick={() => setShown(exam.code)}>
            {STRINGS.coveredShowAll}
          </button>
        </div>
      )}
      {coverable && !covered && (
        <button type="button" className="covered-hide" onClick={() => setShown(null)}>
          <Icon name="lock" size={13} />
          {STRINGS.coveredHideAll}
        </button>
      )}
      {weights.length > 1 && (
        <ul className="paper-chapters">
          {weights.map(([chapter, w]) => (
            <li key={chapter} style={{ '--c': ctx.chapterColor(chapter) } as CSSProperties}>
              {chapterShare(chapter, w, byPoints)}
            </li>
          ))}
        </ul>
      )}
      {progress && progress.done + progress.hard + progress.later > 0 && (
        <div className="paper-progress">
          <span className="paper-dots" aria-hidden="true">
            {progress.marks.map((mark, i) => (
              <i key={i} className={mark ? `is-${mark}` : undefined} />
            ))}
          </span>
          <b>{practisedText(progress.done, progress.total)}</b>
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
        </div>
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
              <PaperQuestion key={q.id} exam={exam} question={q} covered={covered} {...ctx} />
            ))}
          </ol>
        </section>
      ))}
      <PaperPager {...neighbours} onOpen={onOpen} compact={false} />
    </article>
  );
}
