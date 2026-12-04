import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

interface Props {
  lecturers: readonly string[];
  value: string;
  setValue: (lecturer: string) => void;
}

export default function LecturerFilter({ lecturers, value, setValue }: Props) {
  if (lecturers.length < 2) return null;
  return (
    <label className={value ? 'filter-chip is-active' : 'filter-chip'}>
      <Icon name="user" size={15} />
      <select
        aria-label={STRINGS.lecturerLabel}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <option value="">{STRINGS.allLecturers}</option>
        {lecturers.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
      <Icon name="chevronDown" size={14} className="filter-chip-caret" />
    </label>
  );
}
