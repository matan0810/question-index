import { STRINGS } from '../../strings';
import Icon from './Icon';

interface Props {
  by: string;
  dir: string;
  /** Both change in one step, so neither is lost (one address update). */
  setSort: (by: string, dir: string) => void;
  /** "Newest first" and "oldest first", in the words of what is listed. */
  newest: string;
  oldest: string;
}

// The order of a list, one control apart from its filters: date either way, or by lecturer.
export default function SortSelect({ by, dir, setSort, newest, oldest }: Props) {
  const sorts = [
    { value: 'date:desc', label: newest },
    { value: 'date:asc', label: oldest },
    { value: 'lecturer:asc', label: STRINGS.questionsByLecturer },
  ];
  return (
    <label className="search-sort">
      <Icon name="sort" size={16} />
      <select
        value={`${by || 'date'}:${by === 'lecturer' ? 'asc' : dir || 'desc'}`}
        aria-label={STRINGS.questionsSort}
        onChange={(e) => {
          const [nextBy = 'date', nextDir = 'desc'] = e.target.value.split(':');
          setSort(nextBy, nextDir);
        }}
      >
        {sorts.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
