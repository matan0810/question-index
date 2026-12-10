import MathText from './MathText';
import type { QuestionLinks } from './QuestionTags';
import { STRINGS } from '../../strings';
import type { LaidSubpart, QuestionLayout } from '../../utils/parts';

interface Props extends Pick<QuestionLinks, 'topicName' | 'isExcluded' | 'goToTopic'> {
  layout: QuestionLayout;
  /** The question's own topic, which a part without one is about. */
  topic: string;
  /** The parts differ in topic: each names its own. Otherwise none does. */
  perPart: boolean;
  /** Text only, no topic at all: in a simulation the topic gives the way away. */
  bare?: boolean;
}

// A question's text: its opening, then each part once, with its own subparts under it.
export default function QuestionBody({ layout, topic, perPart, bare, ...links }: Props) {
  const { stem, parts } = layout;
  // A part names its topic when the parts differ; a subpart, when it differs from its part's.
  const line = (p: LaidSubpart, shown: string | null) => (
    <>
      <b>{p.label}.</b>
      <span className="question-part-text">
        <MathText>{p.text}</MathText>
      </span>
      {shown && !bare && (
        <span className="question-part-topic">
          <button type="button" onClick={() => links.goToTopic(shown)}>
            {links.topicName(shown)}
          </button>
          {links.isExcluded(shown) && (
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
              <div className="question-part">{line(p, perPart ? (p.topic ?? topic) : null)}</div>
              {p.subs.length > 0 && (
                <ol className="question-subs">
                  {p.subs.map((s) => (
                    <li key={s.label} className="question-part">
                      {line(s, s.topic && s.topic !== (p.topic ?? topic) ? s.topic : null)}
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
