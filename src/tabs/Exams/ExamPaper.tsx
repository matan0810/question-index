import { useWording } from '../../context/wording';
import { useContext, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import CoverToggle from '../../components/question/CoverToggle';
import Icon from '../../components/ui/Icon';
import PrintButton from '../../components/ui/PrintButton';
import { CoveringContext } from '../../context/covering';
import ReservedTag from '../../components/ui/ReservedTag';
import type { Exam } from '../../courses/types';
import { STRINGS, chapterShare, hoursText, sectionText } from '../../strings';
import {
  chapterWeights,
  examProgress,
  paperSections,
  weighsByPoints,
  type ExamNeighbours,
} from '../../utils/examPaper';
import { examName } from '../../utils/sessions';
import PaperPager from './PaperPager';
import PaperProgress from './PaperProgress';
import PaperQuestion, { type PaperContext } from './PaperQuestion';

interface Props extends PaperContext {
  exam: Exam;
  neighbours: ExamNeighbours;
  onOpen: (code: string) => void;
  /** On a phone: back to the list. */
  onBack: (() => void) | null;
  /** Kept clean for a practice exam. */
  reserved: boolean;
  /** The course's name, on top of the printed paper. */
  courseName: string;
}

// One exam as it was handed out: its sections and questions, what each chapter was worth,
// and in study mode how far the student got.
export default function ExamPaper(props: Props) {
  const { exam, neighbours, onOpen, onBack, reserved, courseName, ...ctx } = props;
  const sections = useMemo(() => paperSections(exam), [exam]);
  const ref = useRef<HTMLElement>(null);
  // The last reserved exam whose questions were shown. Not saved: a reload covers it again.
  const [shown, setShown] = useState<string | null>(null);
  const coverable = useContext(CoveringContext) && reserved;
  const covered = coverable && shown !== exam.code;
  // Every question in the paper's own wording, for the whole exam at once.
  const { mode } = useWording();
  const [turned, setTurned] = useState<boolean | null>(null);
  const fullAll = turned ?? mode === 'full';
  const worded = exam.questions.some((q) => !q.missing && q.wording);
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
    <article ref={ref} className="exam-paper print-sheet" aria-labelledby={`paper-${exam.code}`}>
      <div className="paper-nav">
        {onBack && (
          <button type="button" className="text-button paper-back" onClick={onBack}>
            <Icon name="chevronStart" size={15} />
            {STRINGS.examsBack}
          </button>
        )}
        <PaperPager {...neighbours} onOpen={onOpen} compact />
      </div>
      <header className="paper-head">
        <div>
          <p className="print-only paper-course">{courseName}</p>
          <h2 id={`paper-${exam.code}`}>
            {examName(exam)}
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
        <div className="paper-head-tools">
          {coverable && (
            <CoverToggle
              covered={covered}
              toggle={() => setShown(covered ? exam.code : null)}
              all
            />
          )}
          <PrintButton held={covered} />
          {worded && (
            // Covered, it keeps its place unseen, so nothing beside it moves when shown.
            <button
              type="button"
              className={`text-button paper-wording${covered ? ' is-held' : ''}`}
              disabled={covered}
              tabIndex={covered ? -1 : undefined}
              aria-pressed={fullAll}
              onClick={() => setTurned(!fullAll)}
            >
              {fullAll ? STRINGS.examWordingShortAll : STRINGS.examWordingAll}
            </button>
          )}
        </div>
      </header>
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
        <PaperProgress progress={progress} />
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
              <PaperQuestion
                key={q.id}
                exam={exam}
                question={q}
                cover={covered ? { onShow: () => setShown(exam.code) } : null}
                fullAll={fullAll}
                {...ctx}
              />
            ))}
          </ol>
        </section>
      ))}
      <PaperPager {...neighbours} onOpen={onOpen} compact={false} />
    </article>
  );
}
