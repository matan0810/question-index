import Icon from '../../components/ui/Icon';
import type { Exam } from '../../courses/types';
import type { ExamGroup } from '../../utils/examPaper';
import { examTitle, sessionName } from '../../strings';
import { examLecturerLabel } from '../../utils/lecturers';
import { examSemesterLabel } from '../../utils/sessions';

interface Props {
  groups: readonly ExamGroup[];
  /** The exam open beside the list, if any. */
  current: string | null;
  onOpen: (code: string) => void;
  /** In study mode: how many of an exam's questions are done, of how many. */
  progress: ((exam: Exam) => { done: number; total: number }) | null;
  /** The phone's list is a page of its own, with room for the lecturers. */
  roomy: boolean;
  /** Year headings repeat the year in each title only when grouped otherwise. */
  byYear: boolean;
}

// Every exam in view, grouped under a heading; one opens the paper.
export default function ExamList({ groups, current, onOpen, progress, roomy, byYear }: Props) {
  return (
    <div className="exam-list">
      {groups.map((g) => (
        <section key={g.label}>
          <h3>{g.label}</h3>
          <ul>
            {g.exams.map((exam) => {
              const p = progress?.(exam);
              const session = sessionName(exam.moed);
              const semester = examSemesterLabel(exam);
              const title = byYear
                ? [session, semester].filter(Boolean).join(' · ')
                : examTitle(exam.year, session, semester);
              return (
                <li key={exam.code}>
                  <button
                    type="button"
                    className="exam-item"
                    aria-current={current === exam.code ? 'page' : undefined}
                    onClick={() => onOpen(exam.code)}
                  >
                    <span className="exam-item-main">
                      <b>{title}</b>
                      <small>
                        {roomy
                          ? [exam.date, examLecturerLabel(exam)].filter(Boolean).join(' · ')
                          : exam.date}
                      </small>
                    </span>
                    {p && p.done > 0 && (
                      <span
                        className={p.done === p.total ? 'exam-item-done is-all' : 'exam-item-done'}
                      >
                        {p.done === p.total ? (
                          <Icon name="check" size={13} />
                        ) : (
                          `${p.done}/${p.total}`
                        )}
                      </span>
                    )}
                    {roomy && <Icon name="chevronEnd" size={16} className="exam-item-chevron" />}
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
