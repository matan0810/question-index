import { STRINGS } from '../../../strings';

interface Props {
  on: boolean;
  toggle: () => void;
}

// A switch, not a pressed button: study mode is a state that stays until it is turned off.
export default function StudySwitch({ on, toggle }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={STRINGS.studyMode}
      className="study-switch"
      onClick={toggle}
    >
      <span className="study-switch-long">{STRINGS.studyMode}</span>
      <span className="study-switch-short">{STRINGS.studyModeShort}</span>
      <span className="study-switch-track" aria-hidden="true">
        <i />
      </span>
    </button>
  );
}
