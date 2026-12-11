import { STRINGS } from '../../strings';
import Icon from '../ui/Icon';

interface Props {
  covered: boolean;
  toggle: () => void;
  /** A whole exam's questions, rather than one. */
  all?: boolean;
}

// One eye, always in the same place, that shows a covered question and covers it again.
export default function CoverToggle({ covered, toggle, all = false }: Props) {
  const label = covered
    ? all
      ? STRINGS.coveredShowAll
      : STRINGS.coveredShow
    : all
      ? STRINGS.coveredHideAll
      : STRINGS.coveredHide;
  return (
    <button
      type="button"
      className={`cover-toggle${covered ? '' : ' is-shown'}`}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Icon name={covered ? 'eye' : 'eyeOff'} size={16} />
    </button>
  );
}
