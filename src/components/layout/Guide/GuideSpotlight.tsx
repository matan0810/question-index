import { useLayoutEffect, useState, type CSSProperties } from 'react';

// Where the page places the lit part: under the top bar, above the guide's card.
const TOP_GAP = 72;
const PAD = 6;

interface Box {
  id: string;
  top: number;
  left: number;
  width: number;
  height: number;
}

// Dims the page around one part of it, which is brought into view and followed as the page
// scrolls or resizes. Without a part, the whole page is dimmed.
export default function GuideSpotlight({ targetId }: { targetId: string | null }) {
  const [box, setBox] = useState<Box | null>(null);

  useLayoutEffect(() => {
    const el = targetId ? document.getElementById(targetId) : null;
    // Without a part (another tab is open), the render dims the whole page.
    if (!targetId || !el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - TOP_GAP });
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setBox({
          id: targetId,
          top: r.top - PAD,
          left: r.left - PAD,
          width: r.width + 2 * PAD,
          height: r.height + 2 * PAD,
        });
      });
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [targetId]);

  if (!targetId || box?.id !== targetId) return <div className="guide-dim" aria-hidden="true" />;
  const style: CSSProperties = {
    top: box.top,
    left: box.left,
    width: box.width,
    height: box.height,
  };
  return <div className="guide-hole" style={style} aria-hidden="true" />;
}
