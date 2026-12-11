import { STRINGS } from '../../strings';
import Icon from './Icon';

// Prints the page's print sheet (`.print-sheet`) alone, as a clean paper: see print.css.
export default function PrintButton() {
  return (
    <button type="button" className="text-button print-button" onClick={() => window.print()}>
      <Icon name="print" size={16} />
      {STRINGS.print}
    </button>
  );
}
