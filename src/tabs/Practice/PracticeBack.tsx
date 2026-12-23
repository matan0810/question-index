import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

// The way back to Practice's home, the same on every screen it opens.
export default function PracticeBack({ back }: { back: () => void }) {
  return (
    <button type="button" className="text-button practice-back" onClick={back}>
      <Icon name="chevronStart" size={15} />
      {STRINGS.practiceBack}
    </button>
  );
}
