import Icon from '../../components/ui/Icon';
import type { SearchFilterState } from '../../hooks/useSearchFilters';
import type { QuestionSearch } from '../../hooks/useQuestionSearch';
import { STRINGS } from '../../strings';
import { FACETS } from '../../utils/questionSearch';

const SORTS = [
  { value: 'date:desc', label: STRINGS.questionsNewest },
  { value: 'date:asc', label: STRINGS.questionsOldest },
  { value: 'lecturer:asc', label: STRINGS.questionsByLecturer },
];

interface Props {
  filters: SearchFilterState;
  search: QuestionSearch;
  /** On a phone: opens the sheet of filters. */
  onOpenFilters: (() => void) | null;
}

// The text search and the order, and below them every filter chosen, each removable.
export default function SearchBar({ filters, search, onOpenFilters }: Props) {
  const sort = `${filters.sortBy || 'date'}:${filters.sortDir || 'desc'}`;
  const chips = FACETS.flatMap((facet) =>
    search.chosen[facet].map((value) => ({ facet, value, text: search.label(facet, value) })),
  );
  return (
    <section className="search-bar">
      <div className="search-bar-row">
        <label className="search-field">
          <Icon name="search" size={17} />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => filters.setQuery(e.target.value)}
            placeholder={STRINGS.questionsSearch}
            aria-label={STRINGS.questionsSearch}
          />
        </label>
        <label className="search-sort">
          <Icon name="sort" size={16} />
          <select
            value={sort}
            aria-label={STRINGS.questionsSort}
            onChange={(e) => {
              const [by = 'date', dir = 'desc'] = e.target.value.split(':');
              filters.setSort(by, dir);
            }}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        {onOpenFilters && (
          <button type="button" className="search-filters-button" onClick={onOpenFilters}>
            <Icon name="filter" size={16} />
            {STRINGS.questionsFilters}
            {search.activeCount > 0 && <b>{search.activeCount}</b>}
          </button>
        )}
      </div>
      {chips.length > 0 && (
        <ul className="search-chosen" aria-label={STRINGS.questionsChosen}>
          {chips.map((c) => (
            <li key={`${c.facet}:${c.value}`}>
              <button
                type="button"
                aria-label={`${STRINGS.questionsRemove}: ${c.text}`}
                onClick={() => filters.toggleFacet(c.facet, c.value)}
              >
                {c.text}
                <Icon name="close" size={13} />
              </button>
            </li>
          ))}
          <li>
            <button type="button" className="text-button" onClick={filters.clearAll}>
              {STRINGS.questionsClearAll}
            </button>
          </li>
        </ul>
      )}
    </section>
  );
}
