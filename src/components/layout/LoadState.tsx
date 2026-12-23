import type { Loaded } from '../../hooks/useLoaded';
import { STRINGS } from '../../strings';
import Skeleton, { type SkeletonShape } from './Skeleton';

// While something comes: the shape of it when that is known, else a quiet line; when it did not
// come, the way to ask again. Announced to screen readers as it changes.
export default function LoadState({
  loaded,
  shape,
}: {
  loaded: Loaded<unknown>;
  shape?: SkeletonShape;
}) {
  if (loaded.state === 'ready') return null;
  if (loaded.state === 'loading' && shape) return <Skeleton shape={shape} />;
  return (
    <div className="load-state" role="status">
      {loaded.state === 'loading' ? (
        <p className="load-line">{STRINGS.loading}</p>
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
