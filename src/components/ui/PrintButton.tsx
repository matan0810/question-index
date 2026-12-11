import { STRINGS } from '../../strings';
import Icon from './Icon';

// Prints the page's print sheet (`.print-sheet`) alone, as a clean paper: see print.css.
export default function PrintButton() {
  return (
    <button
      type="button"
      className="print-button"
      aria-label={STRINGS.print}
      title={STRINGS.print}
      onClick={() => window.print()}
    >
      <Icon name="print" size={17} />
    </button>
  );
}
