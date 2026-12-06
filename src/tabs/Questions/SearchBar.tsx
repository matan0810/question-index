import SortSelect from '../../components/ui/SortSelect';
import Icon from '../../components/ui/Icon';
import type { SearchFilterState } from '../../hooks/useSearchFilters';
import type { QuestionSearch } from '../../hooks/useQuestionSearch';
import { STRINGS } from '../../strings';
import { FACETS } from '../../utils/questionSearch';

interface Props {
  filters: SearchFilterState;
  search: QuestionSearch;
  /** On a phone: opens the sheet of filters. */
  onOpenFilters: (() => void) | null;
}

// The text search and the order, and below them every filter chosen, each removable.
export default function SearchBar({ filters, search, onOpenFilters }: Props) {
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
        <SortSelect
          by={filters.sortBy}
          dir={filters.sortDir}
          setSort={filters.setSort}
          newest={STRINGS.questionsNewest}
          oldest={STRINGS.questionsOldest}
        />
        {onOpenFilters && (
          <button type="button" className="search-filters-button" onClick={onOpenFilters}>
            <Icon name="filter" size={16} />
            {STRINGS.questionsFilters}
            {search.activeCount > 0 && <b>{search.activeCount}</b>}
          </button>
        )}
      </div>
      {/* On a phone the filters are in a sheet, so the choices show here. On a wide screen the
          checked boxes show them, and a row appearing above would push the page down. */}
      {onOpenFilters && chips.length > 0 && (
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
