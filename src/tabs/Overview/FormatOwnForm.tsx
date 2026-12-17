import { useId, useState } from 'react';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import { STRINGS, formatOwnSummary, formatTotalPoints } from '../../strings';
import {
  OWN_DEFAULT,
  OWN_LIMITS,
  cleanName,
  newPart,
  type OwnFormat,
} from '../../utils/formatChoice';
import FormatMaterial from './FormatMaterial';
import FormatOwnPart from './FormatOwnPart';
import FormatStepper from './FormatStepper';

interface Props {
  choice: ExamFormatChoice;
  save: (own: OwnFormat) => void;
}

// The exam of a lecturer the site does not list, built simply: one part to start, more parts
// for a paper that has them, and in each part what it asks for a student who wants it exact.
export default function FormatOwnForm({ choice, save }: Props) {
  const [draft, setDraft] = useState<OwnFormat>(choice.own ?? OWN_DEFAULT);
  const nameId = useId();
  const { parts } = draft;
  const asked = parts.reduce((n, p) => n + p.questions, 0);
  const answered = parts.reduce((n, p) => n + p.answer, 0);
  const total = parts.reduce((n, p) => n + p.points, 0);
  const setParts = (next: OwnFormat['parts']) => setDraft({ ...draft, parts: next });
  const { hours } = OWN_LIMITS;
  return (
    <form
      className="format-own"
      onSubmit={(e) => {
        e.preventDefault();
        save({ ...draft, name: cleanName(draft.name) });
      }}
    >
      <label htmlFor={nameId}>{STRINGS.formatOwnName}</label>
      <input
        id={nameId}
        className="format-own-name"
        maxLength={OWN_LIMITS.name}
        value={draft.name}
        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
      />
      <FormatStepper
        label={STRINGS.formatOwnHours}
        value={draft.hours}
        min={hours.min}
        max={hours.max}
        step={hours.step}
        change={(n) => setDraft({ ...draft, hours: n })}
      />
      <FormatMaterial
        value={draft.material}
        change={(material) => setDraft({ ...draft, material })}
      />
      {parts.map((part, i) => (
        <FormatOwnPart
          key={i}
          part={part}
          index={i}
          maxQuestions={Math.min(
            OWN_LIMITS.questions.max,
            OWN_LIMITS.total - asked + part.questions,
          )}
          choice={choice}
          change={(next) => setParts(parts.map((p, j) => (j === i ? next : p)))}
          {...(parts.length > 1 ? { remove: () => setParts(parts.filter((_, j) => j !== i)) } : {})}
        />
      ))}
      {parts.length < OWN_LIMITS.parts && asked < OWN_LIMITS.total && (
        <button
          type="button"
          className="format-add"
          onClick={() => setParts([...parts, newPart(Math.max(1, 100 - total))])}
        >
          {STRINGS.formatPartAdd}
        </button>
      )}
      {parts.length > 1 && (
        <p className="format-total">
          {formatTotalPoints(total)} · {formatOwnSummary(asked, answered, 1, draft.hours)}
        </p>
      )}
      <button type="submit" className="pill-button format-own-save">
        {STRINGS.formatOwnSave}
      </button>
    </form>
  );
}
