import type { CSSProperties } from 'react';
import { examsOf } from '../../strings';
import type { Ranked } from '../../utils/overview';

interface Props {
  rank: number;
  topic: Ranked;
  examCount: number;
  max: number;
  name: string;
  /** Its chapter's colour. */
  color: string | undefined;
  open: () => void;
}

// One topic: its place, name, in how many exams, and a bar of its questions.
export default function TopicBar({ rank, topic, examCount, max, name, color, open }: Props) {
  const style = { '--c': color, '--w': `${(topic.questions / max) * 100}%` } as CSSProperties;
  return (
    <li style={style}>
      <button type="button" className="topic-bar reset-button" onClick={open}>
        <span className="topic-bar-rank ink-c">{rank}</span>
        <span className="topic-bar-main">
          <span className="topic-bar-name">
            <bdi>{name}</bdi>
            <small>{examsOf(topic.exams, examCount)}</small>
          </span>
          <span className="topic-bar-track">
            <i />
          </span>
        </span>
        <b className="topic-bar-count">{topic.questions}</b>
      </button>
    </li>
  );
}
