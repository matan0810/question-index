import { useEffect, useState, type CSSProperties } from 'react';

// A thin bar along the top of the window that fills as the page scrolls, in the course colour.
export default function ScrollProgress() {
  const [share, setShare] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setShare(max > 0 ? el.scrollTop / max : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <i style={{ '--share': share } as CSSProperties} />
    </div>
  );
}
