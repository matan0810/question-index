import Icon, { type IconName } from '../ui/Icon';
import type { LabelKey } from '../../hooks/useLabels';
import { STRINGS } from '../../strings';

export interface StudyMarks {
  isDone: (key: string) => boolean;
  toggleDone: (key: string) => void;
  hasLabel: (key: string, label: LabelKey) => boolean;
  toggleLabel: (key: string, label: LabelKey) => void;
}

interface Props extends StudyMarks {
  questionKey: string;
}

// Three marks a student puts on a question, each on or off by itself: done, hard, for later.
export default function StudyButtons({
  questionKey,
  isDone,
  toggleDone,
  hasLabel,
  toggleLabel,
}: Props) {
  const buttons: {
    kind: string;
    icon: IconName;
    label: string;
    on: boolean;
    toggle: () => void;
  }[] = [
    {
      kind: 'done',
      icon: 'check',
      label: STRINGS.studyDone,
      on: isDone(questionKey),
      toggle: () => toggleDone(questionKey),
    },
    {
      kind: 'hard',
      icon: 'hard',
      label: STRINGS.studyHard,
      on: hasLabel(questionKey, 'hard'),
      toggle: () => toggleLabel(questionKey, 'hard'),
    },
    {
      kind: 'later',
      icon: 'later',
      label: STRINGS.studyLater,
      on: hasLabel(questionKey, 'later'),
      toggle: () => toggleLabel(questionKey, 'later'),
    },
  ];
  return (
    <span className="study-buttons" role="group" aria-label={STRINGS.studyMarks}>
      {buttons.map((b) => (
        <button
          key={b.kind}
          type="button"
          className={`study-button is-${b.kind}`}
          aria-pressed={b.on}
          aria-label={b.label}
          title={b.label}
          onClick={b.toggle}
        >
          <Icon name={b.icon} size={15} />
        </button>
      ))}
    </span>
  );
}
