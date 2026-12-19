import type { Loaded } from '../../hooks/useLoaded';
import { STRINGS } from '../../strings';

// While something comes from the server: a quiet line, or, when it did not come, the way to
// ask again. Announced to screen readers as it changes.
export default function LoadState({ loaded }: { loaded: Loaded<unknown> }) {
  if (loaded.state === 'ready') return null;
  return (
    <div className="load-state" role="status">
      {loaded.state === 'loading' ? (
        <p>{STRINGS.loading}</p>
      ) : (
        <>
          <p>{STRINGS.loadFailed}</p>
          <button type="button" className="load-retry" onClick={loaded.retry}>
            {STRINGS.tryAgain}
          </button>
        </>
      )}
    </div>
  );
}
