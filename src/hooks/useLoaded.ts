import { useCallback, useEffect, useState } from 'react';
import { sendError } from '../utils/sendError';

export type Loaded<T> =
  { state: 'loading' } | { state: 'failed'; retry: () => void } | { state: 'ready'; value: T };

/**
 * What a promise gives, as a state a screen can show: loading, failed (with a way to try
 * again) or ready. `load` changes when what is loaded does. `now` is the value when it is already
 * here: then the first drawing has it, and nothing is loaded.
 */
export function useLoaded<T>(load: () => Promise<T>, now?: T): Loaded<T> {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<
    | {
        load: () => Promise<T>;
        attempt: number;
        loaded: Loaded<T>;
      }
    | undefined
  >(() =>
    now === undefined ? undefined : { load, attempt: 0, loaded: { state: 'ready', value: now } },
  );
  const [here] = useState(() => (now === undefined ? undefined : load));
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  useEffect(() => {
    if (load === here && attempt === 0) return;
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
  }, [load, here, attempt, retry]);
  // A result of an earlier load is not shown for a new one.
  return result && result.load === load && result.attempt === attempt
    ? result.loaded
    : { state: 'loading' };
}
