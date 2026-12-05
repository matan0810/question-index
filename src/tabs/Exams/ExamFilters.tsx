import { STRINGS } from '../../strings';
import { MOED_OPTIONS, SEMESTER_OPTIONS } from '../../utils/sessions';

export interface ExamFilterState {
  yearFilter: string;
  setYearFilter: (v: string) => void;
  moedFilter: string;
  setMoedFilter: (v: string) => void;
  semesterFilter: string;
  setSemesterFilter: (v: string) => void;
  lecturerFilter: string;
  setLecturerFilter: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
  sortDir: string;
  setSortDir: (v: string) => void;
  hideLatest: boolean;
  setHideLatest: (on: boolean) => void;
  clearAll: () => void;
}

interface Props extends ExamFilterState {
  years: readonly number[];
  lecturers: readonly string[];
  /** How many filters are on, for the button's badge. */
  active: number;
}

function Select(props: {
  label: string;
  value: string;
  set: (v: string) => void;
  all?: string;
  options: readonly { value: string; label: string }[];
}) {
  return (
    <label className="exam-filter">
      <span>{props.label}</span>
      <select value={props.value} onChange={(e) => props.set(e.target.value)}>
        {props.all !== undefined && <option value="">{props.all}</option>}
        {props.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

// The list's filters and order, folded under one button: most visits need none of them.
export default function ExamFilters(p: Props) {
  const asOptions = (xs: readonly (string | number)[]) =>
    xs.map((x) => ({ value: String(x), label: String(x) }));
  return (
    <details className="exam-filters" open={p.active > 0 || undefined}>
      <summary>
        {STRINGS.examsFilters}
        {p.active > 0 && <b className="exam-filters-count">{p.active}</b>}
      </summary>
      <div className="exam-filters-body">
        <Select
          label={STRINGS.examsYear}
          value={p.yearFilter}
          set={p.setYearFilter}
          all={STRINGS.examsAllYears}
          options={asOptions(p.years)}
        />
        <Select
          label={STRINGS.examsSession}
          value={p.moedFilter}
          set={p.setMoedFilter}
          all={STRINGS.examsAllSessions}
          options={MOED_OPTIONS}
        />
        <Select
          label={STRINGS.examsSemester}
          value={p.semesterFilter}
          set={p.setSemesterFilter}
          all={STRINGS.examsAllSemesters}
          options={SEMESTER_OPTIONS}
        />
        {p.lecturers.length > 1 && (
          <Select
            label={STRINGS.lecturerLabel}
            value={p.lecturerFilter}
            set={p.setLecturerFilter}
            all={STRINGS.allLecturers}
            options={asOptions(p.lecturers)}
          />
        )}
        <Select
          label={STRINGS.examsSortBy}
          value={p.sortBy}
          set={p.setSortBy}
          options={[
            { value: 'date', label: STRINGS.examsSortDate },
            { value: 'lecturer', label: STRINGS.examsSortLecturer },
          ]}
        />
        <Select
          label={STRINGS.examsOrder}
          value={p.sortDir}
          set={p.setSortDir}
          options={[
            { value: 'desc', label: STRINGS.examsNewestFirst },
            { value: 'asc', label: STRINGS.examsOldestFirst },
          ]}
        />
        <label className="exam-filter-check">
          <input
            type="checkbox"
            checked={p.hideLatest}
            onChange={(e) => p.setHideLatest(e.target.checked)}
          />
          {STRINGS.examsHideLatest}
        </label>
        {p.active > 0 && (
          <button type="button" className="text-button" onClick={p.clearAll}>
            {STRINGS.examsClear}
          </button>
        )}
      </div>
    </details>
  );
}
