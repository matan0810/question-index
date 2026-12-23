import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

// The way back to Practice's home, the same on every screen it opens.
interface Props {
  back: () => void;
  /** Where it goes, when not Practice's home. */
  label?: string;
}

export default function PracticeBack({ back, label = STRINGS.practiceBack }: Props) {
  return (
    <button type="button" className="text-button practice-back" onClick={back}>
      <Icon name="chevronStart" size={15} />
      {label}
    </button>
  );
}
