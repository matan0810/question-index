import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { startSignIn } from '../account/sync';
import LoadState from '../components/layout/LoadState';

// Off to Google's sign-in (`signInPath`): this browser first makes the secret that only it
// will have when the sign-in comes back. The step replaces itself, so "back" skips it.
export default function SignIn() {
  const [params] = useSearchParams();
  const back = params.get('back') ?? '/';
  useEffect(() => {
    void startSignIn(back).then((address) => window.location.replace(address));
  }, [back]);
  return <LoadState loaded={{ state: 'loading' }} />;
}
