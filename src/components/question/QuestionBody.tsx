import MathText from './MathText';
import type { QuestionLinks } from './QuestionTags';
import type { Subpart } from '../../courses/types';
import { STRINGS } from '../../strings';
import { questionLayout, type LaidSubpart } from '../../utils/parts';

interface Props extends Pick<QuestionLinks, 'topicName' | 'isExcluded' | 'goToTopic'> {
  summary: string;
  subparts: readonly Subpart[];
  /** The question's own topic: a part shows its topic only when it differs. */
  topic: string;
}

// A question's text: its opening, then each part once, with its own subparts under it.
export default function QuestionBody({ summary, subparts, topic, ...links }: Props) {
  const { stem, parts } = questionLayout(summary, subparts);
  const line = (p: LaidSubpart) => (
    <>
      <b>{p.label}.</b>
      <span className="question-part-text">
        <MathText>{p.text}</MathText>
      </span>
      {p.topic && p.topic !== topic && (
        <span className="question-part-topic">
          <button type="button" onClick={() => p.topic && links.goToTopic(p.topic)}>
            {links.topicName(p.topic)}
          </button>
          {links.isExcluded(p.topic) && (
            <small className="question-excluded">{STRINGS.examsExcluded}</small>
          )}
        </span>
      )}
    </>
  );
  return (
    <div className="question-text">
      {stem && (
        <p className="question-stem">
          <MathText>{stem}</MathText>
        </p>
      )}
      {parts.length > 0 && (
        <ol className="question-parts">
          {parts.map((p) => (
            <li key={p.label}>
              <div className="question-part">{line(p)}</div>
              {p.subs.length > 0 && (
                <ol className="question-subs">
                  {p.subs.map((s) => (
                    <li key={s.label} className="question-part">
                      {line(s)}
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
