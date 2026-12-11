import type { ReactNode } from 'react';
import { STRINGS } from '../../strings';
import Icon from '../ui/Icon';

export interface Cover {
  /** Shows it: this question in a list, every question of the paper on an exam. */
  onShow: () => void;
}

interface Props extends Cover {
  children: ReactNode;
}

// A question's text kept for a practice exam: blurred, and out of reach of the keyboard,
// screen readers and text selection, until the student taps it (or its eye beside it).
export default function CoveredText({ onShow, children }: Props) {
  return (
    <div className="covered">
      <div className="covered-text" inert aria-hidden="true">
        {children}
      </div>
      <button type="button" className="covered-over" onClick={onShow}>
        <Icon name="eye" size={16} />
        {STRINGS.coveredTap}
      </button>
    </div>
  );
}
