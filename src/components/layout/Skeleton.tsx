import { STRINGS } from '../../strings';

/** What is on its way: a course's page, one of its tabs, or the home page's course cards. */
export type SkeletonShape = 'course' | 'tab' | 'cards';

// The shapes of what is coming, in its place, so nothing jumps when it does. They fade in only
// after a moment: what comes at once is drawn with no loading screen before it (DESIGN.md,
// "Loading"). A screen reader hears one word.
export default function Skeleton({ shape }: { shape: SkeletonShape }) {
  const cards = shape === 'cards' ? 3 : 2;
  return (
    <div className={`skeleton is-${shape}`} role="status">
      <span className="visually-hidden">{STRINGS.loading}</span>
      {shape === 'course' && (
        <>
          <div className="skeleton-hero">
            <i />
            <i />
            <i />
          </div>
          <div className="skeleton-tabs" />
        </>
      )}
      <div className="skeleton-cards">
        {Array.from({ length: cards }, (_, i) => (
          <div key={i}>
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}
