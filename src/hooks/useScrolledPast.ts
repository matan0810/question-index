import { useEffect, useRef, useState } from 'react';

// Whether an element has been scrolled off the top of the window, as the height it had there
// (which its place must keep while it shows elsewhere); null while any of it is in view.
export function useScrolledPast() {
  const slot = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      const last = entries.at(-1);
      if (!last) return;
      const { top, height: tall } = last.boundingClientRect;
      setHeight(!last.isIntersecting && top < 0 ? tall : null);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { slot, height };
}
