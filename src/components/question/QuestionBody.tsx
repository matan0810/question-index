import MathText from './MathText';
import QuestionFigure from './QuestionFigure';
import CancelledNote from './CancelledNote';
import type { LaidSubpart, QuestionLayout } from '../../utils/parts';
import { splitAtFigure } from '../../utils/wording';

interface Props {
  layout: QuestionLayout;
  /**
   * The subparts a filter singles out, by id ("א", "ב.ii"): the others are dimmed. Null when
   * none is singled out.
   */
  focused?: ReadonlySet<string> | null;
}

// A question's text: its opening, then each part once, with its own subparts under it. The
// parts' topics are named in the question's head, so nothing comes between its parts.
export default function QuestionBody({ layout, focused = null }: Props) {
  const { stem, parts, figure } = layout;
  const { before, after } = figure ? splitAtFigure(stem) : { before: stem, after: '' };
  const stemText = (text: string) =>
    text && (
      <p className="question-stem">
        <MathText>{text}</MathText>
      </p>
    );
  const line = (p: LaidSubpart) => (
    <>
      <b>{p.label}.</b>
      <span className="question-part-text">
        <MathText>{p.text}</MathText>
      </span>
      {p.cancelled && <CancelledNote />}
    </>
  );
  const dim = (on: boolean) => (focused && on ? ' is-dimmed' : '');
  return (
    <div className="question-text">
      {stemText(before)}
      {figure && <QuestionFigure figure={figure} />}
      {stemText(after)}
      {parts.length > 0 && (
        <ol className="question-parts">
          {parts.map((p) => {
            const id = (s: LaidSubpart) => `${p.label}.${s.label}`;
            const own = focused?.has(p.label) ?? false;
            const anySub = p.subs.some((s) => focused?.has(id(s)));
            return (
              <li key={p.label}>
                <div
                  className={`question-part${dim(!own && !anySub)}${p.cancelled ? ' is-cancelled' : ''}`}
                >
                  {line(p)}
                </div>
                {p.subs.length > 0 && (
                  <ol className="question-subs">
                    {p.subs.map((s) => (
                      <li
                        key={s.label}
                        className={`question-part${dim(!own && !focused?.has(id(s)))}${s.cancelled ? ' is-cancelled' : ''}`}
                      >
                        {line(s)}
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
