import type { QuestionSearch } from '../../hooks/useQuestionSearch';
import type { SearchFilterState } from '../../hooks/useSearchFilters';
import { STRINGS } from '../../strings';
import { PROGRESS, isProgress, type Progress } from '../../utils/questionSearch';
import ChipFacet from './ChipFacet';
import ReservedFacet from './ReservedFacet';
import TopicFacet from './TopicFacet';

interface Props {
  search: QuestionSearch;
  filters: SearchFilterState;
  showMarks: boolean;
}

// The topics outside the syllabus: left out by default.
const EXCLUDED = ['hidden', 'shown'] as const;

const PROGRESS_LABEL: Record<Progress, string> = {
  done: STRINGS.questionsDone,
  undone: STRINGS.questionsUndone,
  hard: STRINGS.studyHard,
  later: STRINGS.studyLater,
};

// Every filter of the questions: on a wide screen beside them, on a phone in a sheet.
export default function FacetPanel({ search, filters, showMarks }: Props) {
  const { chosen, values, counts, label } = search;
  return (
    <div className="facet-panel">
      <header>
        <h2>{STRINGS.questionsFilters}</h2>
        {search.activeCount > 0 && (
          <button type="button" className="text-button" onClick={filters.clearAll}>
            {STRINGS.questionsClear}
          </button>
        )}
      </header>
      <TopicFacet
        groups={search.topicGroups}
        chosen={chosen.topic}
        counts={search.topicCounts}
        name={(t) => label('topic', t)}
        toggle={(t) => filters.toggleFacet('topic', t)}
        chosenChapters={chosen.chapter}
        toggleChapter={(c) => filters.toggleFacet('chapter', c)}
      />
      <ChipFacet
        title={STRINGS.questionsType}
        values={values.type}
        chosen={chosen.type}
        label={(v) => label('type', v)}
        counts={counts('type')}
        toggle={(v) => filters.toggleFacet('type', v)}
      />
      {values.format.length > 1 && (
        <ChipFacet
          title={STRINGS.questionsFormat}
          info={STRINGS.questionsFormatInfo}
          values={values.format}
          chosen={chosen.format}
          label={(v) => label('format', v)}
          counts={counts('format')}
          toggle={(v) => filters.toggleFacet('format', v)}
        />
      )}
      <ChipFacet
        title={STRINGS.questionsYear}
        values={values.year}
        chosen={chosen.year}
        label={(v) => v}
        counts={counts('year')}
        limit={9}
        toggle={(v) => filters.toggleFacet('year', v)}
      />
      <ChipFacet
        title={STRINGS.questionsSession}
        values={values.moed}
        chosen={chosen.moed}
        label={(v) => label('moed', v)}
        counts={counts('moed')}
        toggle={(v) => filters.toggleFacet('moed', v)}
      />
      {values.semester.length > 1 && (
        <ChipFacet
          title={STRINGS.questionsSemester}
          values={values.semester}
          chosen={chosen.semester}
          label={(v) => label('semester', v)}
          counts={counts('semester')}
          toggle={(v) => filters.toggleFacet('semester', v)}
        />
      )}
      {values.lecturer.length > 1 && (
        <ChipFacet
          title={STRINGS.questionsLecturer}
          values={values.lecturer}
          chosen={chosen.lecturer}
          label={(v) => v}
          counts={counts('lecturer')}
          limit={6}
          toggle={(v) => filters.toggleFacet('lecturer', v)}
        />
      )}
      {showMarks && (
        <ChipFacet
          title={STRINGS.questionsProgress}
          values={PROGRESS}
          chosen={search.progress ? [search.progress] : []}
          label={(v) => (isProgress(v) ? PROGRESS_LABEL[v] : v)}
          toggle={(v) => filters.setProgress(search.progress === v ? '' : v)}
        />
      )}
      <ReservedFacet />
      <ChipFacet
        title={STRINGS.excludedFacet}
        values={EXCLUDED}
        chosen={[filters.hideExcluded ? 'hidden' : 'shown']}
        label={(v) => (v === 'shown' ? STRINGS.excludedShown : STRINGS.excludedHidden)}
        standard="hidden"
        toggle={(v) => filters.setHideExcluded(v !== 'shown')}
      />
    </div>
  );
}
