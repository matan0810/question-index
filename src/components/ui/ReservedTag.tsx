import { STRINGS } from '../../strings';
import Icon from './Icon';

// Marks an exam, or a question of one, kept clean for a practice exam.
export default function ReservedTag() {
  return (
    <span className="reserved-tag">
      <Icon name="lock" size={12} />
      {STRINGS.reservedTag}
    </span>
  );
}
