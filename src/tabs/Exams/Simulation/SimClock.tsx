import { useEffect, useState, type ReactNode } from 'react';
import { STRINGS, clockText } from '../../../strings';
import { simClock } from '../../../utils/simulation';

interface Props {
  startedAt: number;
  minutes: number;
  /** Called with whether the time is up, as it ticks. */
  children: (over: boolean) => ReactNode;
}

// The time since the start out of the time set, ticking each second; it runs on past the end.
export default function SimClock({ startedAt, minutes, children }: Props) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const { elapsed, over } = simClock(startedAt, now, minutes);
  return (
    <>
      <p className={`sim-clock${over ? ' is-over' : ''}`} aria-label={STRINGS.simClock}>
        <b>{clockText(elapsed, true)}</b> / {clockText(minutes * 60)}
      </p>
      {children(over)}
    </>
  );
}
