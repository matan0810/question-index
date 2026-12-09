import SelectMenu, { type MenuOption } from '../../components/ui/SelectMenu';
import { STRINGS, reservedHide } from '../../strings';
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
  sortDir: string;
  setSort: (by: string, dir: string) => void;
  hideReserved: boolean;
  setHideReserved: (on: boolean) => void;
  clearAll: () => void;
}

interface Props extends ExamFilterState {
  years: readonly number[];
  lecturers: readonly string[];
  /** How many filters are on, for the button's badge. */
  active: number;
  /** How many exams are kept clean for a practice exam; none hides their filter. */
  reservedCount: number;
}

function Select(props: {
  label: string;
  value: string;
  set: (v: string) => void;
  all: string;
  options: readonly MenuOption[];
}) {
  return (
    <div className="exam-filter">
      <span aria-hidden="true">{props.label}</span>
      <SelectMenu
        label={props.label}
        value={props.value}
        options={[{ value: '', label: props.all }, ...props.options]}
        choose={props.set}
        className="exam-filter-button"
        align="stretch"
      />
    </div>
  );
}

// The list's filters, folded under one button: most visits need none of them. The order is
// apart, above the list (SortSelect).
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
        {p.reservedCount > 0 && (
          <label className="exam-filter-check">
            <input
              type="checkbox"
              checked={p.hideReserved}
              onChange={(e) => p.setHideReserved(e.target.checked)}
            />
            {reservedHide(p.reservedCount)}
          </label>
        )}
        {p.active > 0 && (
          <button type="button" className="text-button" onClick={p.clearAll}>
            {STRINGS.examsClear}
          </button>
        )}
      </div>
    </details>
  );
}
