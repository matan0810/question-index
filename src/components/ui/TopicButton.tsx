import type { CSSProperties } from 'react';

interface Props {
  name: string;
  /** The topic's chapter colour. */
  color: string;
  onClick: () => void;
}

// A topic's name with its chapter's dot, as a button that opens or picks the topic.
export default function TopicButton({ name, color, onClick }: Props) {
  return (
    <button
      type="button"
      className="topic-link"
      style={{ '--c': color } as CSSProperties}
      onClick={onClick}
    >
      <i aria-hidden="true" />
      {name}
    </button>
  );
}
