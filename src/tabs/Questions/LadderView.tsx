import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';
import type { Rung } from '../../utils/ladder';
import QuestionRow from './QuestionRow';

interface Props extends QuestionLinks {
  topic: string;
  rungs: readonly Rung[];
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
  /** All the topic's questions, in place of its ladder. */
  showAll: () => void;
}

// A topic's ladder, opened by the study plan: the topic's name and its few questions in order,
// nothing else. No search and no filters.
export default function LadderView({ topic, rungs, chapterColor, showAll, ...props }: Props) {
  const { goToExam, study, ...links } = props;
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
    </section>
  );
}
