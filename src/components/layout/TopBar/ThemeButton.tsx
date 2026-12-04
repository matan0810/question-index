import { useTheme } from '../../../context/theme';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// Shows where it takes you: a moon by day, a sun by night.
export default function ThemeButton() {
  const { isDark, toggle } = useTheme();
  const label = isDark ? STRINGS.themeToLight : STRINGS.themeToDark;
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={label} title={label}>
      <Icon name={isDark ? 'sun' : 'moon'} size={19} />
    </button>
  );
}
