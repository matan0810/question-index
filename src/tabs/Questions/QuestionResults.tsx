import { useContext, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { CoveringContext } from '../../context/covering';
import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import { usePagination } from '../../hooks/usePagination';
import type { QuestionSearch } from '../../hooks/useQuestionSearch';
import { STRINGS, fromExams, questionCount, showMore } from '../../strings';
import QuestionRow from './QuestionRow';

const PAGE = 50;

interface Props extends QuestionLinks {
  search: QuestionSearch;
  /** Changes when the search does, so the list starts again at its first page. */
  resetKey: string;
  chapterColor: (key: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
  reserved: ReadonlySet<string>;
}

// The questions found: how many, then a page of them at a time.
export default function QuestionResults(props: Props) {
  const { search, resetKey, chapterColor, goToExam, study, reserved, ...links } = props;
  const { results } = search;
  const page = usePagination(results.length, { pageSize: PAGE, resetKey });
  // Every reserved question at once, until the list is left; the settings can make it lasting.
  const [allShown, setAllShown] = useState(false);
  const covering = useContext(CoveringContext) && !allShown;
  const anyCovered = covering && results.some((f) => reserved.has(f.exam.code));
  return (
    <>
      <h2 className="questions-count" aria-live="polite">
        {questionCount(results.length)}{' '}
        <small>
          {fromExams(search.examCount)}
          {search.reservedLeftOut && ` · ${STRINGS.reservedLeftOut}`}
        </small>
      </h2>
      {anyCovered && (
        <p className="covered-line">
          <Icon name="lock" size={14} />
          {STRINGS.coveredCount}
          <button type="button" className="text-button" onClick={() => setAllShown(true)}>
            {STRINGS.coveredShowEvery}
          </button>
        </p>
      )}
      {results.length ? (
        <ol className="questions-list">
          {results.slice(0, page.visible).map((found) => (
            <QuestionRow
              key={found.key}
              found={found}
              color={chapterColor(found.question.chapter)}
              goToExam={goToExam}
              study={study}
              reserved={reserved.has(found.exam.code)}
              covering={covering}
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
    </>
  );
}
