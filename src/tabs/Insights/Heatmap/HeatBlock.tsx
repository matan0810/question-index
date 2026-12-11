import type { CSSProperties } from 'react';
import Icon from '../../../components/ui/Icon';
import { STRINGS, topicCount } from '../../../strings';
import { chapterShortName } from '../../../utils/chapters';
import type { ChapterBlock, HeatColumn } from '../../../utils/heatmap';
import HeatCells from './HeatCells';
import TrendMark from './TrendMark';

interface Props {
  block: ChapterBlock;
  columns: readonly HeatColumn[];
  max: { chapter: number; topic: number };
  open: boolean;
  toggle: () => void;
  topicHe: Readonly<Record<string, string>>;
  /**
   * On a phone a chapter's name gets a line of its own and a topic's trend goes under its
   * name; on a wide screen both sit in the row.
   */
  compact: boolean;
  trendColumn: boolean;
  /** How many exams are recent and how many earlier, for the trend's numbers. */
  periods: { recent: number; earlier: number };
  goToQuestions: (values: Readonly<Record<string, string>>) => void;
}

// A chapter's row, which folds its topics' rows away.
export default function HeatBlock(props: Props) {
  const { block, columns, max, open, topicHe, goToQuestions } = props;
  const { chapter } = block;
  const id = `heat-${chapter?.key ?? 'other'}`;
  const title = chapter ? (
    <button type="button" className="reset-button" aria-expanded={open} onClick={props.toggle}>
      <span className="heat-chevron">
        <Icon name={open ? 'chevronDown' : 'chevronEnd'} size={14} />
      </span>
      <span className="heat-chapter-name ink-c" title={chapter.label}>
        {chapterShortName(chapter.label)}
      </span>
      <small>{topicCount(block.topics.length)}</small>
    </button>
  ) : (
    <span className="heat-chapter-name">{STRINGS.questionsOtherTopics}</span>
  );
  return (
    <tbody id={id} style={{ '--c': chapter?.color } as CSSProperties}>
      {props.compact && (
        <tr className="heat-chapter-title">
          <th scope="rowgroup" colSpan={columns.length + 2}>
            {title}
          </th>
        </tr>
      )}
      {(chapter || !props.compact) && (
        <tr className={props.compact ? 'heat-chapter heat-chapter-sum' : 'heat-chapter'}>
          <th scope={props.compact ? 'row' : 'rowgroup'}>
            {props.compact ? STRINGS.heatWholeChapter : title}
          </th>
          {chapter ? (
            <HeatCells
              row={block}
              columns={columns}
              max={max.chapter}
              name={chapter.label}
              go={(values) => goToQuestions({ chapter: chapter.key, ...values })}
            />
          ) : (
            <td colSpan={columns.length + 1} />
          )}
          {props.trendColumn && <td />}
        </tr>
      )}
      {open &&
        block.topics.map((topic) => {
          const name = topicHe[topic.key] ?? topic.key;
          const trend = topic.trend?.trend && (
            <TrendMark trend={topic.trend} periods={props.periods} />
          );
          return (
            <tr
              key={topic.key}
              className={topic.excluded ? 'heat-topic is-excluded' : 'heat-topic'}
            >
              <th scope="row">
                {name}
                {topic.excluded && <small className="heat-excluded">{STRINGS.examsExcluded}</small>}
                {props.compact && trend}
              </th>
              <HeatCells
                row={topic}
                columns={columns}
                max={max.topic}
                name={name}
                go={(values) =>
                  goToQuestions({
                    topic: topic.key,
                    ...values,
                    ...(topic.excluded ? { showExcl: '1' } : {}),
                  })
                }
              />
              {props.trendColumn && <td className="heat-trend">{trend}</td>}
            </tr>
          );
        })}
    </tbody>
  );
}
