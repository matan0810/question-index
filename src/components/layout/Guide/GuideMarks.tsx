import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// A picture of the marks menu, so the third step shows what it describes.
export default function GuideMarks() {
  return (
    <div className="guide-marks" aria-hidden="true">
      <span className="study-menu-button">
        <Icon name="more" size={18} />
      </span>
      <span className="guide-mark is-done">
        <Icon name="check" size={15} />
        {STRINGS.studyDone}
      </span>
      <span className="guide-mark is-hard">
        <Icon name="hard" size={15} />
        {STRINGS.studyHard}
      </span>
      <span className="guide-mark is-later">
        <Icon name="later" size={15} />
        {STRINGS.studyLater}
      </span>
    </div>
  );
}
