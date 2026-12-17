import { useId, useState } from 'react';
import { API_ORIGIN, sendReport } from '../../api/server';
import { STRINGS, formatReportText } from '../../strings';
import { OWN_DEFAULT, OWN_LIMITS, cleanName, type OwnFormat } from '../../utils/formatChoice';
import FormatStepper from './FormatStepper';

interface Props {
  /** The course's id, as in its address. */
  course: string;
  /** What the student described before, to change it. */
  own: OwnFormat | undefined;
  save: (own: OwnFormat) => void;
}

// The exam of a lecturer the site does not know: three numbers, and a name only to send it on.
// Sent, it reaches the owner as a report, to add the lecturer for every student.
export default function FormatOwnForm({ course, own, save }: Props) {
  const [draft, setDraft] = useState<OwnFormat>(own ?? OWN_DEFAULT);
  const [share, setShare] = useState(true);
  const nameId = useId();
  const set = (change: Partial<OwnFormat>) => {
    const next = { ...draft, ...change };
    setDraft({ ...next, answer: Math.min(next.answer, next.questions) });
  };
  const submit = () => {
    const kept = { ...draft, name: cleanName(draft.name) };
    if (share && API_ORIGIN) {
      const text = formatReportText(kept.name, kept.questions, kept.answer, kept.hours);
      // Saved whether or not it arrives: the student's exam does not wait on the server.
      void sendReport({ course, question: '', kind: 'format', text });
    }
    save(kept);
  };
  const { questions, hours } = OWN_LIMITS;
  return (
    <form
      className="format-own"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <label htmlFor={nameId}>{STRINGS.formatOwnName}</label>
      <input
        id={nameId}
        className="format-own-name"
        maxLength={OWN_LIMITS.name}
        value={draft.name}
        onChange={(e) => set({ name: e.target.value })}
      />
      <FormatStepper
        label={STRINGS.formatOwnQuestions}
        value={draft.questions}
        min={questions.min}
        max={questions.max}
        change={(n) =>
          set({ questions: n, answer: draft.answer === draft.questions ? n : draft.answer })
        }
      />
      <FormatStepper
        label={STRINGS.formatOwnAnswer}
        value={draft.answer}
        min={1}
        max={draft.questions}
        change={(n) => set({ answer: n })}
      />
      <FormatStepper
        label={STRINGS.formatOwnHours}
        value={draft.hours}
        min={hours.min}
        max={hours.max}
        step={hours.step}
        change={(n) => set({ hours: n })}
      />
      {API_ORIGIN && (
        <label className="format-own-share">
          <input type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} />
          {STRINGS.formatOwnShare}
        </label>
      )}
      <button type="submit" className="pill-button format-own-save">
        {STRINGS.formatOwnSave}
      </button>
    </form>
  );
}
