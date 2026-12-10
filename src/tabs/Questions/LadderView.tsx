import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import Icon from '../../components/ui/Icon';
import { STRINGS, ladderOtherType, ladderTitle } from '../../strings';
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

// A topic's ladder, opened by the study plan: its few questions in order, each under the step
// it stands for, with the marks menu that makes the topic done. No search and no filters.
export default function LadderView({ topic, rungs, chapterColor, showAll, ...props }: Props) {
  const { goToExam, study, ...links } = props;
  const stepName = (r: Rung) => {
    if (r.role === 'typical') return STRINGS.ladderTypical;
    if (r.role === 'newest') return STRINGS.ladderNewest;
    if (r.role === 'otherType') return ladderOtherType(links.typeName(r.question.type));
    return STRINGS.ladderMore;
  };
  return (
    <section className="questions-main">
      <header className="ladder-banner">
        <h2>{ladderTitle(links.topicName(topic), rungs.length)}</h2>
        <p>{STRINGS.ladderNote}</p>
        <button type="button" className="text-button ladder-all" onClick={showAll}>
          {STRINGS.ladderAll}
          <Icon name="chevronEnd" size={14} />
        </button>
      </header>
      <ol className="ladder">
        {rungs.map((r, i) => (
          <li key={r.key} className="ladder-step">
            <h3 className="ladder-step-head">
              <span className="ladder-step-number" aria-hidden="true">
                {i + 1}
              </span>
              {stepName(r)}
            </h3>
            <ul className="questions-list">
              <QuestionRow
                found={r}
                color={chapterColor(r.question.chapter)}
                goToExam={goToExam}
                study={study}
                reserved={false}
                {...links}
              />
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
