import { describe, expect, it } from 'vitest';
import { HARD, MIX } from '../../../hooks/usePracticeAddress';
import { chosenSet } from '../chosenSet';

const sources = {
  topics: ['a'],
  pool: () => [],
  marks: { has: () => false },
  hard: [],
} as unknown as Parameters<typeof chosenSet>[1];
const none = { mix: '', mixOn: '', hard: false } as unknown as Parameters<typeof chosenSet>[0];

describe('the set a Practice address names', () => {
  it('is the mix before the hard questions, and nothing when neither is named', () => {
    expect(chosenSet(none, sources)).toBeNull();
    expect(chosenSet({ ...none, hard: true } as typeof none, sources)?.id).toBe(HARD);
    expect(chosenSet({ ...none, mix: 'a', hard: true } as typeof none, sources)?.id).toBe(MIX);
  });
});
