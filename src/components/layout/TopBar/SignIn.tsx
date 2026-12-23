import { Link, useLocation } from 'react-router';
import { signInPath } from '../../../account/sync';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// For a guest, beside the settings: off to Google, and back to this very screen. A round
// person icon, a twin of the gear beside it (the owner, 2026-12-20); its name is the label.
export default function SignIn() {
  const { pathname, search } = useLocation();
  return (
    <Link
      className="sign-in"
      to={signInPath(pathname + search)}
      aria-label={STRINGS.signIn}
      title={STRINGS.signIn}
    >
      <Icon name="user" size={19} />
    </Link>
  );
}
