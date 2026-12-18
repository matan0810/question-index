import { useTheme } from '../../../context/theme';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// Following the device, light or dark, all in sight: which one is on is plain.
export default function ThemeChoice() {
  const { choice, choose } = useTheme();
  const options = [
    { value: null, icon: 'device', label: STRINGS.themeDevice },
    { value: 'light', icon: 'sun', label: STRINGS.themeLight },
    { value: 'dark', icon: 'moon', label: STRINGS.themeDark },
  ] as const;
  return (
    <div className="settings-row is-stacked">
      <span>{STRINGS.settingsTheme}</span>
      <span className="theme-choice" role="group" aria-label={STRINGS.settingsTheme}>
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={choice === o.value}
            onClick={() => choice !== o.value && choose(o.value)}
          >
            <Icon name={o.icon} size={15} />
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}
