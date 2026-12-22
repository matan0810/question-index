import { useId } from 'react';
import Icon, { type IconName } from '../../components/ui/Icon';

interface Props {
  icon: IconName;
  title: string;
  hint: string;
  onClick: () => void;
}

// One way to practise, on Practice's home: its name and a line on it. The whole row is the
// button, and what there is to choose waits on the screen it opens.
export default function PracticeWay({ icon, title, hint, onClick }: Props) {
  const id = useId();
  return (
    <button
      type="button"
      className="practice-row practice-way"
      aria-labelledby={id}
      aria-describedby={`${id}-hint`}
      onClick={onClick}
    >
      <span className="practice-row-icon" aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
      <span className="practice-row-text">
        <b id={id}>{title}</b>
        <span id={`${id}-hint`}>{hint}</span>
      </span>
      <Icon name="chevronEnd" size={18} className="practice-way-arrow" />
    </button>
  );
}
