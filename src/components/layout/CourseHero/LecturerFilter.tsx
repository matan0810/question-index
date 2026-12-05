import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import SelectMenu from '../../ui/SelectMenu';

interface Props {
  lecturers: readonly string[];
  value: string;
  setValue: (lecturer: string) => void;
}

export default function LecturerFilter({ lecturers, value, setValue }: Props) {
  if (lecturers.length < 2) return null;
  return (
    <SelectMenu
      label={STRINGS.lecturerLabel}
      value={value}
      options={[
        { value: '', label: STRINGS.allLecturers },
        ...lecturers.map((l) => ({ value: l, label: l })),
      ]}
      choose={setValue}
      className={value ? 'filter-chip is-active' : 'filter-chip'}
      prefix={<Icon name="user" size={15} />}
      align="end"
    />
  );
}
