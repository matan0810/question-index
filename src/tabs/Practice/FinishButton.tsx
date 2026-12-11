import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

export interface FinishMark {
  on: boolean;
  toggle: () => void;
}

// The student's own mark that a topic is finished, under its questions; only they decide.
export default function FinishButton({ on, toggle }: FinishMark) {
  return (
    <div className="ladder-finish">
      <button type="button" className="pill-button" aria-pressed={on} onClick={toggle}>
        <Icon name="check" size={16} />
        {STRINGS.planFinish}
      </button>
    </div>
  );
}
