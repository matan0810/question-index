import { useEffect, useState } from 'react';
import { dayOf, type Day } from '../utils/days';

/** How long until the next midnight on the device's clock, in milliseconds. */
export function untilMidnight(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

/**
 * Today on the device's clock, kept current: at midnight, and when the student comes back to a
 * tab left open (a sleeping laptop misses its timers), so the plan never shows yesterday.
 */
export function useToday(): Day {
  const [today, setToday] = useState(() => dayOf(new Date()));
  useEffect(() => {
    const check = () => setToday(dayOf(new Date()));
    // A second past midnight, so the clock is surely on the new day.
    const timer = window.setTimeout(check, untilMidnight(new Date()) + 1000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('focus', check);
    };
  }, [today]);
  return today;
}
