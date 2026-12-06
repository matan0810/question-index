import { useTheme } from '../../../context/theme';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// Light or dark, both in sight: which one is on is plain, unlike a button that names the other.
export default function ThemeChoice() {
  const { isDark, toggle } = useTheme();
  const options = [
    { dark: false, icon: 'sun', label: STRINGS.themeLight },
    { dark: true, icon: 'moon', label: STRINGS.themeDark },
  ] as const;
  return (
    <div className="settings-row">
      <span>{STRINGS.settingsTheme}</span>
      <span className="theme-choice" role="group" aria-label={STRINGS.settingsTheme}>
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={isDark === o.dark}
            onClick={() => isDark !== o.dark && toggle()}
          >
            <Icon name={o.icon} size={15} />
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}
