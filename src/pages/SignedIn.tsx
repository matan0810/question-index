import { useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { SIGN_IN_BACK as BACK } from '../../shared/account';
import { signIn } from '../account/sync';
import LoadState from '../components/layout/LoadState';

// Where Google's sign-in comes back to (the Worker's `/auth/google/callback`): the one-time
// code in the address is traded for the session, the address is replaced, and the student is
// back where they were. A sign-in that was cancelled or failed just goes back; the student
// can try again.

export default function SignedIn() {
  const { code } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  useEffect(() => {
    const goTo = (asked: string | null | undefined) =>
      navigate(asked && BACK.test(asked) ? asked : '/', { replace: true });
    if (code) void signIn(code).then(goTo);
    else goTo(params.get('back'));
  }, [code, params, navigate]);
  return <LoadState loaded={{ state: 'loading' }} />;
}
