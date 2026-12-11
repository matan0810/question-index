import { useEffect, useId, useRef, useState } from 'react';
import { guideStep, STRINGS } from '../../../strings';
import Icon, { type IconName } from '../../ui/Icon';
import { FILTERS_ID, PRACTICE_TAB_ID, TABS_ID } from '../ids';
import GuideMarks from './GuideMarks';
import GuideSpotlight from './GuideSpotlight';

interface Step {
  /** The part of the page the step lights up, or none. */
  target: string | null;
  icon: IconName;
  title: string;
  body: string;
}

const STEPS: readonly Step[] = [
  { target: TABS_ID, icon: 'overview', title: STRINGS.guideTabsTitle, body: STRINGS.guideTabsBody },
  {
    target: FILTERS_ID,
    icon: 'filter',
    title: STRINGS.guideFiltersTitle,
    body: STRINGS.guideFiltersBody,
  },
  {
    target: PRACTICE_TAB_ID,
    icon: 'calendar',
    title: STRINGS.guidePlanTitle,
    body: STRINGS.guidePlanBody,
  },
  { target: null, icon: 'check', title: STRINGS.guideMarksTitle, body: STRINGS.guideMarksBody },
];

interface Props {
  onClose: () => void;
}

// Four short steps, each lighting up what it speaks of. A native modal dialog: the focus
// stays inside and Escape skips. Closing it any way remembers it (useGuide).
export default function Guide({ onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [index, setIndex] = useState(0);
  const step = STEPS[index] ?? STEPS[0];
  const last = index === STEPS.length - 1;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  useEffect(() => next.current?.focus(), [index]);

  if (!step) return null;
  return (
    <dialog
      ref={ref}
      className="guide"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <GuideSpotlight targetId={step.target} />
      <div className="guide-card">
        <span className="guide-icon" aria-hidden="true">
          <Icon name={step.icon} size={24} />
        </span>
        <h2 id={titleId}>{step.title}</h2>
        <p>{step.body}</p>
        {step.target === null && <GuideMarks />}
        <div className="guide-foot">
          {last ? (
            <span />
          ) : (
            <button type="button" className="guide-skip" onClick={onClose}>
              {STRINGS.guideSkip}
            </button>
          )}
          <span className="guide-dots" aria-hidden="true">
            {STEPS.map((s, i) => (
              <i key={s.title} className={i === index ? 'is-on' : undefined} />
            ))}
          </span>
          <span className="visually-hidden">{guideStep(index + 1, STEPS.length)}</span>
          <button
            ref={next}
            type="button"
            className="guide-next"
            onClick={() => (last ? onClose() : setIndex(index + 1))}
          >
            {last ? STRINGS.guideDone : STRINGS.guideNext}
          </button>
        </div>
      </div>
    </dialog>
  );
}
