import { useWording, type WordingMode } from '../../../context/wording';
import { STRINGS } from '../../../strings';

// How a question opens, everywhere; a card or a whole exam can still be turned by hand.
export default function WordingChoice() {
  const { mode, setMode } = useWording();
  const options: { value: WordingMode; label: string }[] = [
    { value: 'full', label: STRINGS.wordingChoiceFull },
    { value: 'short', label: STRINGS.wordingChoiceShort },
  ];
  return (
    <div className="settings-row is-stacked">
      <span>{STRINGS.settingsWording}</span>
      <span className="theme-choice" role="group" aria-label={STRINGS.settingsWording}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={mode === o.value}
            onClick={() => mode !== o.value && setMode(o.value)}
          >
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}
