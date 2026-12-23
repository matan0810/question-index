import { useCallback, useEffect, useState } from 'react';
import { sendError } from '../utils/sendError';

export type Loaded<T> =
  { state: 'loading' } | { state: 'failed'; retry: () => void } | { state: 'ready'; value: T };

/**
 * What a promise gives, as a state a screen can show: loading, failed (with a way to try
 * again) or ready. `load` changes when what is loaded does.
 */
export function useLoaded<T>(load: () => Promise<T>): Loaded<T> {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{
    load: () => Promise<T>;
    attempt: number;
    loaded: Loaded<T>;
  }>();
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  useEffect(() => {
    let live = true;
    load().then(
      (value) => live && setResult({ load, attempt, loaded: { state: 'ready', value } }),
      (error: unknown) => {
        // The network's failures are left out there; what stays is data the site cannot read.
        sendError(error);
        if (live) setResult({ load, attempt, loaded: { state: 'failed', retry } });
      },
    );
    return () => {
      live = false;
    };
  }, [load, attempt, retry]);
  // A result of an earlier load is not shown for a new one.
  return result && result.load === load && result.attempt === attempt
    ? result.loaded
    : { state: 'loading' };
}
