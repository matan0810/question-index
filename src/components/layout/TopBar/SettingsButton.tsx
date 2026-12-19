import { useSettingsAddress } from '../../../hooks/useSettingsAddress';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// A guest's gear: the settings straight away (signed in, the account menu has them).
export default function SettingsButton() {
  const { open, show } = useSettingsAddress();
  return (
    <button
      type="button"
      className="icon-button"
      onClick={show}
      aria-label={STRINGS.settingsLabel}
      title={STRINGS.settingsLabel}
      aria-haspopup="dialog"
      aria-expanded={open}
    >
      <Icon name="settings" size={19} />
    </button>
  );
}
