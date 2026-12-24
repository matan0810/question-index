import { useLayoutEffect, useRef, type RefObject } from 'react';

const GLIDE: KeyframeAnimationOptions = { duration: 260, easing: 'cubic-bezier(0.2, 0, 0, 1)' };

/**
 * Softens a change of tab. The card above the tabs is not the same height in every tab (a
 * phone shows it on Overview alone), so the tabs would jump: they glide from where they were
 * tapped instead, and what is under them fades in. `keep` is called at the tap, before the
 * change.
 */
export function useTabMotion(tab: string, slot: RefObject<HTMLElement | null>) {
  const from = useRef<number | null>(null);
  const shown = useRef(tab);
  useLayoutEffect(() => {
    const el = slot.current;
    const top = from.current;
    from.current = null;
    // The first tab drawn is not a change.
    if (!el || shown.current === tab) return;
    shown.current = tab;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const moved = top === null ? 0 : top - el.getBoundingClientRect().top;
    const start = `translateY(${moved}px)`;
    if (moved) el.animate([{ transform: start }, { transform: 'none' }], GLIDE);
    for (let next = el.nextElementSibling; next; next = next.nextElementSibling)
      next.animate(
        [
          { opacity: 0, transform: moved ? start : 'translateY(8px)' },
          { opacity: 1, transform: 'none' },
        ],
        GLIDE,
      );
  }, [tab, slot]);
  return {
    keep: () => {
      from.current = slot.current?.getBoundingClientRect().top ?? null;
    },
  };
}
