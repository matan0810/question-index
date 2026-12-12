import { chapterColorOf } from '../../utils/chapters';
import { useAddressedPanel } from '../../hooks/useAddressedPanel';
import type { StudyMarks } from '../../components/question/StudyMenu';
import { useFamilies } from '../../context/families';
import { PHONE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { useQuestionSearch, type QuestionData } from '../../hooks/useQuestionSearch';
import type { SearchFilterState } from '../../hooks/useSearchFilters';
import { showQuestions } from '../../strings';
import FacetPanel from './FacetPanel';
import FamilyBanner from './FamilyBanner';
import FilterSheet from './FilterSheet';
import QuestionResults from './QuestionResults';
import SearchBar from './SearchBar';

interface Props extends QuestionData {
  filters: SearchFilterState;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
  goToExam: (code: string) => void;
  study: StudyMarks;
  /** The student has marked a question: the filter by marks appears. */
  marked: boolean;
}

// The phone's filter sheet has an address of its own, so Back closes it.
const FILTERS_PARAM = 'filters';

// Every question in view, searched and filtered by facets: beside them on a wide screen,
// in a sheet from the bottom on a phone.
export default function QuestionsTab({ filters, study, marked, ...props }: Props) {
  const phone = useMediaQuery(PHONE_QUERY);
  const sheet = useAddressedPanel(FILTERS_PARAM);
  const { summary } = useFamilies();
  // An unknown family id (an old or mistyped address) is ignored rather than showing nothing.
  const family = filters.family ? summary(filters.family) : undefined;
  const search = useQuestionSearch(filters, props, study, family);
  const { results } = search;

  const panel = <FacetPanel search={search} filters={filters} showMarks={marked} />;
  const chapterColor = chapterColorOf(props.chapters);
  const links = {
    topicName: (t: string) => props.topicHe[t] ?? t,
    typeName: (t: string) => props.questionTypes[t]?.label ?? t,
    isExcluded: props.isExcluded,
    goToTopic: props.goToTopic,
    goToType: props.goToType,
  };

  return (
    <div className="questions">
      <SearchBar filters={filters} search={search} onOpenFilters={phone ? sheet.show : null} />
      {phone ? (
        <FilterSheet open={sheet.open} onClose={sheet.close} action={showQuestions(results.length)}>
          {panel}
        </FilterSheet>
      ) : (
        <aside className="questions-aside">{panel}</aside>
      )}
      <section className="questions-main">
        {family && <FamilyBanner family={family} onClear={() => filters.setFamily('')} />}
        <QuestionResults
          search={search}
          resetKey={JSON.stringify([
            filters.query,
            filters.facets,
            filters.progress,
            filters.family,
          ])}
          chapterColor={chapterColor}
          goToExam={props.goToExam}
          study={study}
          reserved={props.reserved}
          {...links}
        />
      </section>
    </div>
  );
}
