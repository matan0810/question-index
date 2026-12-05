import { STRINGS } from '../../strings';

interface Props {
  by: string;
  dir: string;
  /** Both change in one step, so neither is lost (one address update). */
  setSort: (by: string, dir: string) => void;
  /** "Newest first" and "oldest first" in full, in the words of what is listed. */
  newest: string;
  oldest: string;
}

// The order of a list, apart from its filters: three short segments, one tap each.
export default function SortSelect({ by, dir, setSort, newest, oldest }: Props) {
  const current = by === 'lecturer' ? 'lecturer:asc' : `date:${dir || 'desc'}`;
  const sorts = [
    { value: 'date:desc', short: STRINGS.sortNew, full: newest },
    { value: 'date:asc', short: STRINGS.sortOld, full: oldest },
    { value: 'lecturer:asc', short: STRINGS.sortLecturer, full: STRINGS.questionsByLecturer },
  ];
  return (
    <div className="sort-segments" role="group" aria-label={STRINGS.questionsSort}>
      {sorts.map((s) => (
        <button
          key={s.value}
          type="button"
          aria-pressed={s.value === current}
          aria-label={s.full}
          title={s.full}
          onClick={() => {
            const [nextBy = 'date', nextDir = 'desc'] = s.value.split(':');
            setSort(nextBy, nextDir);
          }}
        >
          {s.short}
        </button>
      ))}
    </div>
  );
}
