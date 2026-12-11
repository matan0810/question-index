import { STRINGS, planScopeUpTo } from '../../../strings';

interface Props {
  /** The topic the study plan's exam runs up to, by name. */
  scope: string;
  scoped: boolean;
  setScoped: (scoped: boolean) => void;
}

// "על מה?" for a full exam when the plan's exam runs up to a topic: the whole course by
// default, as the exam's shape is, or the plan's part of it.
export default function SimScope({ scope, scoped, setScoped }: Props) {
  return (
    <fieldset className="sim-field">
      <legend>{STRINGS.simScope}</legend>
      {[false, true].map((on) => (
        <label key={String(on)} className="plan-goal">
          <input
            type="radio"
            name="sim-scope"
            checked={scoped === on}
            onChange={() => setScoped(on)}
          />
          <span>
            <b>{on ? planScopeUpTo(scope) : STRINGS.planScopeAll}</b>
            {on && <small>{STRINGS.simScopeHint}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
