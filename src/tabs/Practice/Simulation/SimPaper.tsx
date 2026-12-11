import type { ReactNode } from 'react';
import type { Found } from '../../../utils/questionSearch';
import type { SimPart, SimQuestion as Slot } from '../../../utils/simulation';
import { simPartName, simPartText } from '../../../strings';
import SimQuestion from './SimQuestion';

interface Props {
  parts: readonly SimPart[];
  found: (key: string) => Found | null;
  /** What goes under a question, if anything. */
  under?: (slot: Slot, number: number, found: Found) => ReactNode;
}

// The simulation's questions by part, numbered through, as one paper.
export default function SimPaper({ parts, found, under }: Props) {
  // Numbered through the parts, skipping a question the course no longer has.
  const numbered: { slot: Slot; f: Found; number: number }[][] = [];
  let count = 0;
  for (const part of parts) {
    const row: { slot: Slot; f: Found; number: number }[] = [];
    for (const slot of part.questions) {
      const f = found(slot.key);
      if (f) row.push({ slot, f, number: ++count });
    }
    numbered.push(row);
  }
  return (
    <>
      {parts.map((part, i) => {
        const named = parts.length > 1 || part.choose !== undefined;
        return (
          <section key={i} className="paper-section">
            {named && (
              <h3>
                {parts.length > 1 && <b>{simPartName(i + 1)}</b>}
                <span>{simPartText(part.choose, part.questions.length)}</span>
              </h3>
            )}
            <ol className="paper-questions">
              {(numbered[i] ?? []).map(({ slot, f, number }) => (
                <SimQuestion
                  key={slot.key}
                  number={number}
                  question={f.question}
                  points={slot.points}
                >
                  {under?.(slot, number, f)}
                </SimQuestion>
              ))}
            </ol>
          </section>
        );
      })}
    </>
  );
}
