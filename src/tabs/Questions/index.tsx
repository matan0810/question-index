import { useState } from 'react';
import type { StudyMarks } from '../../components/question/StudyMenu';
import { useFamilies } from '../../context/families';
import { PHONE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { usePagination } from '../../hooks/usePagination';
import { useQuestionSearch, type QuestionData } from '../../hooks/useQuestionSearch';
import type { SearchFilterState } from '../../hooks/useSearchFilters';
import { STRINGS, fromExams, questionCount, showMore, showQuestions } from '../../strings';
import type { StudyPlanState } from '../../hooks/useStudyPlan';
import FacetPanel from './FacetPanel';
import FamilyBanner from './FamilyBanner';
import FilterSheet from './FilterSheet';
import LadderView from './LadderView';
import QuestionRow from './QuestionRow';
import SearchBar from './SearchBar';
import TodayWalk from './TodayWalk';

const PAGE = 50;

interface Props extends QuestionData {
  filters: SearchFilterState;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
  goToExam: (code: string) => void;
  /** Back to the study plan, from its walk. */
  goToPlan: () => void;
  study: StudyMarks;
  /** The student has marked a question: the filter by marks appears. */
  marked: boolean;
  /** A topic's ladder and the day's review question, from the study plan. */
  plan: Pick<
    StudyPlanState,
    | 'ladder'
    | 'moreQuestion'
    | 'reviewQuestion'
    | 'canFinish'
    | 'topic'
    | 'toggleFinished'
    | 'walk'
    | 'setWalkAt'
    | 'upcoming'
    | 'addTopic'
  >;
}

// Every question in view, searched and filtered by facets: beside them on a wide screen,
// in a sheet from the bottom on a phone.
export default function QuestionsTab({ filters, study, marked, plan, ...props }: Props) {
  const phone = useMediaQuery(PHONE_QUERY);
  const [sheet, setSheet] = useState(false);
  const { summary } = useFamilies();
  // An unknown family id (an old or mistyped address) is ignored rather than showing nothing.
  const family = filters.family ? summary(filters.family) : undefined;
  const search = useQuestionSearch(filters, props, study, family);
  const { results } = search;
  const page = usePagination(results.length, {
    pageSize: PAGE,
    resetKey: JSON.stringify([filters.query, filters.facets, filters.progress, filters.family]),
  });

  const panel = <FacetPanel search={search} filters={filters} showMarks={marked} />;
  const chapterColor = (key: string) =>
    props.chapters.find((c) => c.key === key)?.color ?? 'var(--dark)';
  const links = {
    topicName: (t: string) => props.topicHe[t] ?? t,
    typeName: (t: string) => props.questionTypes[t]?.label ?? t,
    isExcluded: props.isExcluded,
    goToTopic: props.goToTopic,
    goToType: props.goToType,
  };

  // The walk through today's questions, one at a time, while a plan gives them.
  if (filters.walk && plan.walk.length)
    return (
      <div className="questions is-ladder">
        <TodayWalk
          at={filters.walk}
          go={filters.setWalk}
          plan={plan}
          toPlan={props.goToPlan}
          chapterColor={chapterColor}
          goToExam={props.goToExam}
          study={study}
          {...links}
        />
      </div>
    );

  // A ladder in the address shows it in place of the search, or with a review question that
  // question alone; an unknown topic or question is ignored.
  const topic = filters.ladder;
  const review = topic && filters.review ? plan.reviewQuestion(topic, filters.review) : null;
  const rungs = review ? [review] : topic ? plan.ladder(topic) : [];
  if (rungs.length)
    return (
      <div className="questions is-ladder">
        <LadderView
          topic={topic}
          rungs={rungs}
          more={review ? null : plan.moreQuestion(topic)}
          finished={
            plan.canFinish && !review
              ? { on: plan.topic(topic).finished, toggle: () => plan.toggleFinished(topic) }
              : null
          }
          chapterColor={chapterColor}
          goToExam={props.goToExam}
          study={study}
          showAll={() => filters.showTopic(topic)}
          {...links}
        />
      </div>
    );

  return (
    <div className="questions">
      <SearchBar
        filters={filters}
        search={search}
        onOpenFilters={phone ? () => setSheet(true) : null}
      />
      {phone ? (
        <FilterSheet
          open={sheet}
          onClose={() => setSheet(false)}
          action={showQuestions(results.length)}
        >
          {panel}
        </FilterSheet>
      ) : (
        <aside className="questions-aside">{panel}</aside>
      )}
      <section className="questions-main">
        {family && <FamilyBanner family={family} onClear={() => filters.setFamily('')} />}
        <h2 className="questions-count" aria-live="polite">
          {questionCount(results.length)}{' '}
          <small>
            {fromExams(search.examCount)}
            {search.reservedLeftOut && ` · ${STRINGS.reservedLeftOut}`}
          </small>
        </h2>
        {results.length ? (
          <ol className="questions-list">
            {results.slice(0, page.visible).map((found) => (
              <QuestionRow
                key={found.key}
                found={found}
                color={chapterColor(found.question.chapter)}
                goToExam={props.goToExam}
                study={study}
                reserved={props.reserved.has(found.exam.code)}
                {...links}
              />
            ))}
          </ol>
        ) : (
          <p className="empty-state">{STRINGS.questionsNone}</p>
        )}
        {page.hasMore && (
          <button type="button" className="recurring-more" onClick={page.showMore}>
            {showMore(Math.min(PAGE, page.remaining))}
          </button>
        )}
      </section>
    </div>
  );
}
