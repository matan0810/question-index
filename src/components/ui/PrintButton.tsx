import { STRINGS } from '../../strings';
import Icon from './Icon';

// Prints the page's print sheet (`.print-sheet`) alone, as a clean paper: see print.css.
// `held` shows it faded in its place, saying why it waits, so nothing beside it moves.
export default function PrintButton({ held = false }: { held?: boolean }) {
  const label = held ? STRINGS.printHeld : STRINGS.print;
  return (
    <button
      type="button"
      className={held ? 'print-button is-held' : 'print-button'}
      aria-disabled={held || undefined}
      aria-label={label}
      title={label}
      onClick={() => {
        if (!held) window.print();
      }}
    >
      <Icon name="print" size={17} />
    </button>
  );
}
