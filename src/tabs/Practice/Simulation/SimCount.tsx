import { STRINGS, simShortHint } from '../../../strings';

interface Props {
  count: number;
  /** The most it may be: what the pool holds, up to the most a short exam has. */
  max: number;
  setCount: (count: number) => void;
}

// A short exam's size: how many questions, each worth the same.
export default function SimCount({ count, max, setCount }: Props) {
  return (
    <fieldset className="sim-field">
      <legend>{STRINGS.simCount}</legend>
      <div className="sim-count">
        <span>{simShortHint(count)}</span>
        <button
          type="button"
          aria-label={STRINGS.simCountFewer}
          disabled={count <= 1}
          onClick={() => setCount(count - 1)}
        >
          −
        </button>
        <output aria-live="polite">{count}</output>
        <button
          type="button"
          aria-label={STRINGS.simCountMore}
          disabled={count >= max}
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
    </fieldset>
  );
}
