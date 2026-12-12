import Icon from '../../components/ui/Icon';
import ReservedTag from '../../components/ui/ReservedTag';
import type { Exam } from '../../courses/types';
import type { ExamGroup } from '../../utils/examPaper';
import { STRINGS, examTitle, sessionName } from '../../strings';
import { examSemesterLabel } from '../../utils/sessions';

interface Props {
  groups: readonly ExamGroup[];
  /** The exam open beside the list, if any. */
  current: string | null;
  onOpen: (code: string) => void;
  /** In study mode: how many of an exam's questions are done, of how many. */
  progress: ((exam: Exam) => { done: number; total: number }) | null;
  /** The phone's list is a page of its own: each row shows an arrow to its exam. */
  roomy: boolean;
  /** Year headings repeat the year in each title only when grouped otherwise. */
  byYear: boolean;
  /** The exams kept clean for a practice exam, tagged. */
  reserved: ReadonlySet<string>;
}

// Every exam in view, grouped under a heading; one opens the paper.
export default function ExamList(props: Props) {
  const { groups, current, onOpen, progress, roomy, byYear, reserved } = props;
  return (
    <div className="exam-list">
      {/* The year headings below are h3: on a phone the list is the page, with no h2 above. */}
      <h2 className="visually-hidden">{STRINGS.tabExams}</h2>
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
                      <b>
                        {title}
                        {reserved.has(exam.code) && <ReservedTag />}
                      </b>
                      <small>{exam.date}</small>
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
