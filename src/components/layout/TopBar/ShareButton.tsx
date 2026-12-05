import { useEffect, useState } from 'react';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';

// The course's shared page, c/<id>/, whose link card names the course (scripts/brand.ts).
const sharedAddress = (id: string) => `${location.origin}${import.meta.env.BASE_URL}c/${id}/`;

// Shares the course: the phone's share sheet where there is one, a copied link otherwise.
export default function ShareButton({ courseId, title }: { courseId: string; title: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const share = async () => {
    const url = sharedAddress(courseId);
    if (typeof navigator.share === 'function') {
      // Closing the sheet rejects; nothing to do then.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(url).then(
      () => setCopied(true),
      () => undefined,
    );
  };

  return (
    <>
      <button
        type="button"
        className="icon-button"
        onClick={() => void share()}
        aria-label={STRINGS.shareCourse}
        title={STRINGS.shareCourse}
      >
        <Icon name={copied ? 'check' : 'share'} size={19} />
      </button>
      <span className="share-note" role="status">
        {copied ? STRINGS.shareCopied : ''}
      </span>
    </>
  );
}
