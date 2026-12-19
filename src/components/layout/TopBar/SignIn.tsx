import { useLocation } from 'react-router';
import { signInUrl } from '../../../account/sync';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// For a guest, beside the settings: off to Google, and back to this very screen. On a phone
// it is a round person icon (the word does not fit beside the course switcher).
export default function SignIn() {
  const { pathname, search } = useLocation();
  return (
    <a
      className="sign-in"
      href={signInUrl(pathname + search)}
      aria-label={STRINGS.signIn}
      title={STRINGS.signIn}
    >
      <Icon name="user" size={19} />
      <span className="sign-in-word">{STRINGS.signIn}</span>
    </a>
  );
}
