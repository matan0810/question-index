import { useRef, useState } from 'react';
import Dialog from '../../components/ui/Dialog';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import { STRINGS, formatOwnRowText, hoursText } from '../../strings';
import FormatOwnForm from './FormatOwnForm';

interface Props {
  course: string;
  choice: ExamFormatChoice;
  onClose: () => void;
}

// "Who teaches you?": the lecturers the site knows, each with their exam in a line, the latest
// exam's marked; a tap chooses and closes. Below, the student's own exam when theirs is not listed.
export default function FormatPicker({ course, choice, onClose }: Props) {
  const { options, current, latestKey, own } = choice;
  const [describing, setDescribing] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  // The latest exam's lecturer first: the one most students have.
  const listed = [...options].sort(
    (a, b) => Number(b.key === latestKey) - Number(a.key === latestKey),
  );
  const pick = (key: string) => {
    choice.chooseLecturer(key);
    onClose();
  };
  return (
    <Dialog
      title={describing ? STRINGS.formatOwnTitle : STRINGS.formatPickTitle}
      className="format-picker"
      focus={first}
      onClose={onClose}
    >
      {describing ? (
        <>
          <FormatOwnForm
            course={course}
            own={own}
            save={(o) => {
              choice.chooseOwn(o);
              onClose();
            }}
          />
          <button type="button" className="format-back" onClick={() => setDescribing(false)}>
            {STRINGS.formatOwnBack}
          </button>
        </>
      ) : (
        <>
          <ul className="format-options">
            {listed.map((o, i) => (
              <li key={o.key}>
                <button
                  ref={i === 0 ? first : undefined}
                  type="button"
                  className="format-option"
                  aria-pressed={!own && o.key === current}
                  onClick={() => pick(o.key)}
                >
                  <b>
                    {o.name}
                    {o.key === latestKey && <span>{STRINGS.formatLatestTag}</span>}
                  </b>
                  <small>{o.summary}</small>
                </button>
              </li>
            ))}
            {own && (
              <li>
                <button
                  type="button"
                  className="format-option"
                  aria-pressed
                  onClick={() => setDescribing(true)}
                >
                  <b>{own.name || STRINGS.formatOwnLabel}</b>
                  <small>
                    {formatOwnRowText(own.questions, own.answer)} · {hoursText(own.hours)}
                  </small>
                </button>
              </li>
            )}
          </ul>
          {!own && (
            <button type="button" className="format-add" onClick={() => setDescribing(true)}>
              {STRINGS.formatOwnAdd}
            </button>
          )}
        </>
      )}
    </Dialog>
  );
}
