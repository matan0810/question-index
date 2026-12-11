import NativeSelect from '../../../components/ui/NativeSelect';
import { STRINGS, planScopeUpTo } from '../../../strings';

interface Props {
  /** The plan's topics in syllabus order: "up to" counts in that order, across chapters. */
  topics: readonly string[];
  name: (topic: string) => string;
  /** The last topic the exam covers, or '' for the whole course. */
  upTo: string;
  change: (upTo: string) => void;
}

// What the exam covers: the whole course, or the syllabus up to a topic, as for a midterm.
// The phone's own list, in syllabus order; not by chapter, since a course's chapters may be
// the exam's parts rather than stages of the syllabus.
export default function PlanScope({ topics, name, upTo, change }: Props) {
  return (
    <NativeSelect
      aria-label={STRINGS.planScope}
      value={upTo}
      onChange={(e) => change(e.target.value)}
    >
      <option value="">{STRINGS.planScopeAll}</option>
      {topics.map((t) => (
        <option key={t} value={t}>
          {planScopeUpTo(name(t))}
        </option>
      ))}
    </NativeSelect>
  );
}
