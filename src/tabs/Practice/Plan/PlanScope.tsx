import { useState } from 'react';
import NativeSelect from '../../../components/ui/NativeSelect';
import { STRINGS } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';
import TopicChips from '../TopicChips';

interface Props {
  /** The plan's topics by chapter, in syllabus order. */
  groups: readonly ChapterGroup[];
  name: (topic: string) => string;
  /** The topics the exam covers, or none for the whole course. */
  scope: readonly string[];
  change: (scope: string[]) => void;
}

// What the exam covers: the whole course, or the topics the student picks, as for a midterm or
// a lecturer who taught in another order. Picking starts from none; a chapter goes in whole
// from its row.
export default function PlanScope({ groups, name, scope, change }: Props) {
  const [part, setPart] = useState(scope.length > 0);
  return (
    <>
      <NativeSelect
        aria-label={STRINGS.planScope}
        value={part ? 'part' : ''}
        onChange={(e) => {
          const on = e.target.value === 'part';
          setPart(on);
          if (!on) change([]);
        }}
      >
        <option value="">{STRINGS.planScopeAll}</option>
        <option value="part">{STRINGS.planScopePart}</option>
      </NativeSelect>
      {part && (
        <>
          {!scope.length && <p className="plan-tuning-note">{STRINGS.planScopePick}</p>}
          <TopicChips groups={groups} name={name} known={scope} change={change} />
        </>
      )}
    </>
  );
}
