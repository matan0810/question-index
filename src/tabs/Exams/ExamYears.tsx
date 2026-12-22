import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS, examCellLabel, sessionName } from '../../strings';
import type { ExamGroup, ExamProgress } from '../../utils/examPaper';
import type { Exam } from '../../courses/types';
import { examName, examSemesterLabel } from '../../utils/sessions';

interface Props {
  /** The exams by year; within a year, from the first held to the last. */
  groups: readonly ExamGroup[];
  onOpen: (code: string) => void;
  progress: ((exam: Exam) => ExamProgress) | null;
  /** The exams kept clean for a practice exam, marked with a lock. */
  reserved: ReadonlySet<string>;
}

// The phone's list: a line for each year and a cell for each of its exams, so many years are
// in view at once. A bar along a cell's foot is how much of the exam is solved, and a cell all
// solved is green; the exam's date is on its paper.
export default function ExamYears({ groups, onOpen, progress, reserved }: Props) {
  return (
    <div className="exam-years">
      <h2 className="visually-hidden">{STRINGS.tabExams}</h2>
      {groups.map((g) => (
        <section key={g.label}>
          <h3>{g.label}</h3>
          <ul>
            {g.exams.map((exam) => {
              const p = progress?.(exam);
              const kept = reserved.has(exam.code);
              const solved = p ? { done: p.done, total: p.total } : null;
              return (
                <li key={exam.code}>
                  <button
                    type="button"
                    className={p && p.done === p.total ? 'exam-cell is-all' : 'exam-cell'}
                    style={{ '--share': p && p.total ? p.done / p.total : 0 } as CSSProperties}
                    aria-label={examCellLabel(examName(exam), solved, kept)}
                    onClick={() => onOpen(exam.code)}
                  >
                    <b>{sessionName(exam.moed)}</b>
                    <span>
                      {kept && <Icon name="lock" size={11} />}
                      {examSemesterLabel(exam)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
