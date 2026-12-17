import { useState } from 'react';
import type { ExamFormatChoice } from '../../hooks/useExamFormat';
import { FORM_NAME, STRINGS, formatTopicsText } from '../../strings';
import type { OwnPart, PartForm } from '../../utils/formatChoice';
import FormatChips from './FormatChips';

interface Props {
  part: OwnPart;
  choice: ExamFormatChoice;
  change: (part: OwnPart) => void;
}

// What a part asks, for a student who wants it exact: its chapters, its types, the form of its
// questions where the course has more than one, and its topics, behind one more tap since they
// are many.
export default function FormatPartAsks({ part, choice, change }: Props) {
  const { vocab, names, forms, topicChapter } = choice;
  const formOptions: [PartForm, string][] = [
    ['any', STRINGS.formatAskAll],
    ...forms.map((f): [PartForm, string] => [f, FORM_NAME[f]]),
  ];
  const [topicsOpen, setTopicsOpen] = useState(part.topics.length > 0);
  // Topics of the chapters chosen, where the course knows each topic's chapter.
  const topics = vocab.topics.filter(
    (t) => !part.chapters.length || !topicChapter || part.chapters.includes(topicChapter[t] ?? ''),
  );
  const chapters = (chosen: string[]) => {
    const kept = topicChapter
      ? part.topics.filter((t) => !chosen.length || chosen.includes(topicChapter[t] ?? ''))
      : part.topics;
    change({ ...part, chapters: chosen, topics: kept });
  };
  return (
    <div className="format-asks">
      <FormatChips
        label={STRINGS.formatAskChapter}
        options={vocab.chapters.map((k) => ({ key: k, label: k }))}
        chosen={part.chapters}
        change={chapters}
      />
      <FormatChips
        label={STRINGS.formatAskType}
        options={vocab.types.map((k) => ({ key: k, label: names.type(k) }))}
        chosen={part.types}
        change={(types) => change({ ...part, types })}
      />
      {forms.length > 1 && (
        <fieldset className="format-ask">
          <legend>{STRINGS.formatAskForm}</legend>
          <div className="plan-chips">
            {formOptions.map(([form, label]) => (
              <button
                key={form}
                type="button"
                className="plan-chip"
                aria-pressed={part.form === form}
                onClick={() => change({ ...part, form })}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {topicsOpen ? (
        <FormatChips
          label={STRINGS.formatAskTopic}
          options={topics.map((k) => ({ key: k, label: names.topic(k) }))}
          chosen={part.topics}
          change={(chosen) => change({ ...part, topics: chosen })}
        />
      ) : (
        <button type="button" className="format-what" onClick={() => setTopicsOpen(true)}>
          {STRINGS.formatAskTopic}: {STRINGS.formatTopicsAll}
          <small>{STRINGS.formatTopicsChoose}</small>
        </button>
      )}
      {!topicsOpen && part.topics.length > 0 && (
        <small>{formatTopicsText(part.topics.map(names.topic))}</small>
      )}
    </div>
  );
}
