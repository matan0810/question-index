import { STRINGS } from '../../strings';
import Icon from './Icon';
import SelectMenu from './SelectMenu';

interface Props {
  by: string;
  dir: string;
  /** Both change in one step, so neither is lost (one address update). */
  setSort: (by: string, dir: string) => void;
  /** "Newest first" and "oldest first", in the words of what is listed. */
  newest: string;
  oldest: string;
}

// The order of a list, apart from its filters: "מיון:" and the order in force, opening the
// site's menu of the three.
export default function SortSelect({ by, dir, setSort, newest, oldest }: Props) {
  return (
    <SelectMenu
      label={STRINGS.questionsSort}
      value={by === 'lecturer' ? 'lecturer:asc' : `date:${dir || 'desc'}`}
      options={[
        { value: 'date:desc', label: newest },
        { value: 'date:asc', label: oldest },
        { value: 'lecturer:asc', label: STRINGS.questionsByLecturer },
      ]}
      choose={(value) => {
        const [nextBy = 'date', nextDir = 'desc'] = value.split(':');
        setSort(nextBy, nextDir);
      }}
      className="sort-button"
      prefix={
        <>
          <Icon name="sort" size={15} />
          <span className="sort-button-label">{STRINGS.questionsSort}:</span>
        </>
      }
      align="end"
    />
  );
}
