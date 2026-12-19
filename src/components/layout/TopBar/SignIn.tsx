import { useLocation } from 'react-router';
import { signInUrl } from '../../../account/sync';
import { STRINGS } from '../../../strings';

// For a guest, beside the settings: off to Google, and back to this very screen.
export default function SignIn() {
  const { pathname, search } = useLocation();
  return (
    <a className="sign-in" href={signInUrl(pathname + search)}>
      {STRINGS.signIn}
    </a>
  );
}
