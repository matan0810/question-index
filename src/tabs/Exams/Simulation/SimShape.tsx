import type { ExamShape } from '../../../courses/types';
import { STRINGS, simFewer, simMoreOf, simPartName, simPartText } from '../../../strings';

interface Props {
  shape: ExamShape;
  /** The student's count of questions, chapter by chapter in each part. */
  counts: readonly (readonly number[])[];
  setCounts: (counts: number[][]) => void;
  /** How many questions each chapter can give. */
  supply: ReadonlyMap<string, number>;
  chapterName: (chapter: string) => string;
}

// The exam's shape to change before starting: how many questions from each chapter.
export default function SimShape({ shape, counts, setCounts, supply, chapterName }: Props) {
  const initial = () => shape.parts.map((p) => p.chapters.map((c) => c.questions));
  const changed = counts.some((p, i) =>
    p.some((n, j) => n !== shape.parts[i]?.chapters[j]?.questions),
  );
  const set = (i: number, j: number, n: number) =>
    setCounts(counts.map((p, a) => (a === i ? p.map((v, b) => (b === j ? n : v)) : [...p])));
  return (
    <fieldset className="sim-field">
      <legend>{STRINGS.simShape}</legend>
      {shape.parts.map((part, i) => {
        const n = counts[i]?.reduce((a, b) => a + b, 0) ?? 0;
        const choose = part.choose === undefined ? undefined : Math.min(part.choose, n);
        return (
          <div key={i} className="sim-part">
            <p className="sim-part-head">
              {shape.parts.length > 1 && <b>{simPartName(i + 1)}</b>}
              <span>{simPartText(choose, n)}</span>
            </p>
            {part.chapters.map((c, j) => {
              const value = counts[i]?.[j] ?? 0;
              const name = chapterName(c.chapter);
              return (
                <div key={c.chapter} className="sim-count">
                  <span>{name}</span>
                  <button
                    type="button"
                    aria-label={simFewer(name)}
                    disabled={value <= 0}
                    onClick={() => set(i, j, value - 1)}
                  >
                    −
                  </button>
                  <output aria-live="polite">{value}</output>
                  <button
                    type="button"
                    aria-label={simMoreOf(name)}
                    disabled={value >= (supply.get(c.chapter) ?? 0)}
                    onClick={() => set(i, j, value + 1)}
                  >
                    +
                  </button>
                </div>
              );
            })}
          </div>
        );
      })}
      {changed && (
        <button type="button" className="plan-link" onClick={() => setCounts(initial())}>
          {STRINGS.simShapeReset}
        </button>
      )}
    </fieldset>
  );
}
