import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { SIGN_IN_BACK as BACK } from '../../shared/account';
import { signIn } from '../account/sync';
import LoadState from '../components/layout/LoadState';

// Where Google's sign-in comes back to (the Worker's `/auth/google/callback`): the session
// is kept, the address that carried it is replaced, and the student is back where they were.
// A sign-in that was cancelled or failed just goes back; the student can try again.

export default function SignedIn() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  useEffect(() => {
    const token = params.get('token');
    const asked = params.get('back') ?? '/';
    const back = BACK.test(asked) ? asked : '/';
    const done = () => navigate(back, { replace: true });
    if (token) void signIn(token, params.get('name') ?? '').finally(done);
    else done();
  }, [params, navigate]);
  return <LoadState loaded={{ state: 'loading' }} />;
}
