import { HARD, MIX, type PracticeAddress } from '../../hooks/usePracticeAddress';
import { STRINGS } from '../../strings';
import { isMixMark, mixQuestions } from '../../utils/mix';
import type { Found } from '../../utils/questionSearch';

interface Sources {
  /** The topics that have questions. */
  topics: readonly string[];
  pool: Parameters<typeof mixQuestions>[1];
  marks: Parameters<typeof mixQuestions>[3];
  hard: readonly Found[];
}

/** The set the address names: the student's mix, or the questions marked hard; else none. */
export function chosenSet(
  { mix, mixOn, hard: open }: Pick<PracticeAddress, 'mix' | 'mixOn' | 'hard'>,
  { topics, pool, marks, hard }: Sources,
) {
  if (mix) {
    const picked = mix.split(',');
    return {
      id: MIX,
      kicker: STRINGS.practiceMix,
      empty: STRINGS.mixEmpty,
      questions: mixQuestions(
        topics.filter((t) => picked.includes(t)),
        pool,
        mixOn.split(',').filter(isMixMark),
        marks,
      ),
    };
  }
  return open
    ? { id: HARD, kicker: STRINGS.practiceHard, empty: STRINGS.practiceHardNone, questions: hard }
    : null;
}
