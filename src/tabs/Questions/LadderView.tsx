import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import QuestionRow from './QuestionRow';

interface Props extends QuestionLinks {
  topic: string;
  rungs: readonly Found[];
  /** One more question of the topic, while it has more to give. */
  more: (() => void) | null;
  /** The student's mark that the topic is finished, while a study plan runs. */
  finished: { on: boolean; toggle: () => void } | null;
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
  /** All the topic's questions, in place of its ladder. */
  showAll: () => void;
}

// A topic's ladder, opened by the study plan: the topic's name and its few questions in order,
// then the student's own mark that the topic is finished. No search and no filters.
export default function LadderView(props: Props) {
  const { topic, rungs, more, finished, chapterColor, showAll, ...rest } = props;
  const { goToExam, study, ...links } = rest;
  return (
    <section className="questions-main">
      <header className="ladder-head">
        <h2 className="questions-count">{links.topicName(topic)}</h2>
        <button type="button" className="text-button ladder-all" onClick={showAll}>
          {STRINGS.ladderAll}
          <Icon name="chevronEnd" size={14} />
        </button>
      </header>
      <ol className="questions-list">
        {rungs.map((r) => (
          <QuestionRow
            key={r.key}
            found={r}
            color={chapterColor(r.question.chapter)}
            goToExam={goToExam}
            study={study}
            reserved={false}
            {...links}
          />
        ))}
      </ol>
      {more && (
        <div className="ladder-more">
          <button type="button" className="text-button" onClick={more}>
            <Icon name="plus" size={15} />
            {STRINGS.ladderMore}
          </button>
        </div>
      )}
      {finished && (
        <div className="ladder-finish">
          <button
            type="button"
            className="pill-button"
            aria-pressed={finished.on}
            onClick={finished.toggle}
          >
            <Icon name="check" size={16} />
            {STRINGS.planFinish}
          </button>
        </div>
      )}
    </section>
  );
}
