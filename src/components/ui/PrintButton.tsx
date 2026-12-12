import { STRINGS } from '../../strings';
import Icon from './Icon';

// Prints the page's print sheet (`.print-sheet`) alone, as a clean paper: see print.css.
// `hidden` keeps its place, so the buttons beside it never move when it comes and goes.
export default function PrintButton({ hidden = false }: { hidden?: boolean }) {
  return (
    <button
      type="button"
      className={hidden ? 'print-button is-held' : 'print-button'}
      inert={hidden}
      aria-hidden={hidden || undefined}
      aria-label={STRINGS.print}
      title={STRINGS.print}
      onClick={() => window.print()}
    >
      <Icon name="print" size={17} />
    </button>
  );
}
