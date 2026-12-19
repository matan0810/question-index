import { useEffect, useState } from 'react';
import { onAccount } from '../account/sync';
import { readAccount, type Account } from '../account/session';

/** The account signed in on this device, kept current when it signs in or out (any tab). */
export function useAccount(): Account | undefined {
  const [account, setAccount] = useState(readAccount);
  useEffect(() => {
    const reread = () => setAccount(readAccount());
    const stop = onAccount(reread);
    window.addEventListener('storage', reread);
    return () => {
      stop();
      window.removeEventListener('storage', reread);
    };
  }, []);
  return account;
}
