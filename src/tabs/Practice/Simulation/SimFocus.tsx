import { useId } from 'react';
import { STRINGS, planScopeUpTo, simFocusHard } from '../../../strings';

/** What a composed exam is on: the whole course, the plan's part of it, a topic, or the hard ones. */
export type FocusKind = 'all' | 'upTo' | 'topic' | 'hard';

export interface ShortTopic {
  key: string;
  name: string;
  /** How many questions a short exam on it may draw. */
  supply: number;
}

interface Props {
  kind: FocusKind;
  setKind: (kind: FocusKind) => void;
  topic: string;
  setTopic: (topic: string) => void;
  /** The topic the study plan's exam runs up to, by name; null for the whole course. */
  scope: string | null;
  topics: readonly ShortTopic[];
  /** How many questions marked hard a short exam may draw. */
  hard: number;
}

// "על מה?": the whole course by default, as the exam's shape is; the plan's part of it; or a
// short exam on one topic or of the questions marked hard.
export default function SimFocus({ kind, setKind, topic, setTopic, scope, topics, hard }: Props) {
  const id = useId();
  const options: { kind: FocusKind; title: string; hint?: string }[] = [
    { kind: 'all', title: STRINGS.planScopeAll },
    ...(scope
      ? [{ kind: 'upTo' as const, title: planScopeUpTo(scope), hint: STRINGS.simScopeHint }]
      : []),
    ...(topics.length ? [{ kind: 'topic' as const, title: STRINGS.simFocusTopic }] : []),
    ...(hard > 0 ? [{ kind: 'hard' as const, title: simFocusHard(hard) }] : []),
  ];
  return (
    <fieldset className="sim-field">
      <legend>{STRINGS.simScope}</legend>
      {options.map((o) => (
        <label key={o.kind} className="plan-goal">
          <input
            type="radio"
            name="sim-focus"
            checked={kind === o.kind}
            onChange={() => setKind(o.kind)}
          />
          <span>
            <b>{o.title}</b>
            {o.hint && <small>{o.hint}</small>}
          </span>
        </label>
      ))}
      {kind === 'topic' && (
        <div className="practice-pick sim-topic">
          <label htmlFor={id} className="visually-hidden">
            {STRINGS.simFocusTopic}
          </label>
          <select id={id} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t.key} value={t.key}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </fieldset>
  );
}
