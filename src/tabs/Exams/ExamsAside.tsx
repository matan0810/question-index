import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import SortSelect from '../../components/ui/SortSelect';
import type { Exam } from '../../courses/types';
import { STRINGS, examCountLine } from '../../strings';
import { examProgress, yearsInOrder, type ExamGroup } from '../../utils/examPaper';
import ExamFilters, { type ExamFilterState } from './ExamFilters';
import ExamList from './ExamList';
import ExamYears from './ExamYears';

interface Props extends ExamFilterState {
  queryFilter: string;
  setQueryFilter: (v: string) => void;
  listed: readonly Exam[];
  groups: readonly ExamGroup[];
  byYear: boolean;
  years: readonly number[];
  lecturers: readonly string[];
  open: Exam | null;
  onOpen: (code: string) => void;
  phone: boolean;
  reserved: ReadonlySet<string>;
  hidden: ReadonlySet<string> | null;
  study: StudyMarks | null;
}

// The side of the exams tab: the search, the filters and the list.
export default function ExamsAside(props: Props) {
  const { listed, study } = props;
  const active = [
    props.yearFilter,
    props.moedFilter,
    props.semesterFilter,
    props.lecturerFilter,
  ].filter(Boolean).length;
  const progress = study && ((e: Exam) => examProgress(e, study.isDone, study.hasLabel));
  const order = (
    <SortSelect
      by={props.sortBy}
      dir={props.sortDir}
      setSort={props.setSort}
      newest={STRINGS.examsNewestFirst}
      oldest={STRINGS.examsOldestFirst}
    />
  );
  return (
    <nav className="exams-aside" aria-label={STRINGS.examsListLabel}>
      <label className="exams-search">
        <Icon name="search" size={16} />
        <input
          type="search"
          value={props.queryFilter}
          onChange={(e) => props.setQueryFilter(e.target.value)}
          placeholder={STRINGS.examsSearch}
          aria-label={STRINGS.examsSearch}
        />
      </label>
      <ExamFilters {...props} active={active} order={props.phone && order} />
      <div className="exams-order">
        <span>
          {examCountLine(listed.length)}
          {props.hidden && ` · ${STRINGS.reservedLeftOut}`}
        </span>
        {!props.phone && order}
      </div>
      {!listed.length ? (
        <p className="empty-state">{STRINGS.noData}</p>
      ) : props.phone && props.byYear ? (
        <ExamYears
          groups={yearsInOrder(props.groups)}
          onOpen={props.onOpen}
          progress={progress}
          reserved={props.reserved}
        />
      ) : (
        <ExamList
          groups={props.groups}
          current={props.open?.code ?? null}
          onOpen={props.onOpen}
          progress={progress}
          roomy={props.phone}
          byYear={props.byYear}
          reserved={props.reserved}
        />
      )}
    </nav>
  );
}
