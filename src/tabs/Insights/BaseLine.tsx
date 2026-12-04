import Icon from '../../components/ui/Icon';
import { FILTERS_ID } from '../../components/layout/ids';
import { STRINGS, examsInView } from '../../strings';

interface Props {
  exams: number;
  firstYear: number;
  lastYear: number;
  lecturer: string;
}

function focusFilters() {
  const filters = document.getElementById(FILTERS_ID);
  filters?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  filters?.focus({ preventScroll: true });
}

// What every number below is counted over, and the way to change it.
export default function BaseLine({ exams, firstYear, lastYear, lecturer }: Props) {
  return (
    <p className="insight-base">
      <Icon name="calendar" size={14} />
      {STRINGS.insightsBasedOn} <b>{examsInView(exams)}</b>
      {' · '}
      <bdi dir="ltr">{firstYear === lastYear ? firstYear : `${firstYear}–${lastYear}`}</bdi>
      {' · '}
      {lecturer || STRINGS.insightsAllLecturers}
      <button type="button" className="text-button" onClick={focusFilters}>
        {STRINGS.insightsChange}
      </button>
    </p>
  );
}
