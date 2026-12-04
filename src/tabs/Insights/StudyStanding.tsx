import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS, ofText } from '../../strings';

interface Props {
  practised: number;
  total: number;
  next: { name: string; color: string; onOpen: () => void } | null;
}

// Study mode only: how many of the top topics the student has practised, and what is next.
export default function StudyStanding({ practised, total, next }: Props) {
  return (
    <section className="study-standing">
      <div className="study-standing-main">
        <span className="insight-icon">
          <Icon name="user" size={18} />
        </span>
        <div>
          <b>{ofText(practised, total)}</b> {STRINGS.standingPractised}
          <span className="study-standing-bar" aria-hidden="true">
            <i style={{ inlineSize: `${(practised / total) * 100}%` }} />
          </span>
        </div>
      </div>
      {next ? (
        <>
          <div className="study-standing-next">
            <small>{STRINGS.standingNext}</small>
            <b className="ink-c" style={{ '--c': next.color } as CSSProperties}>
              {next.name}
            </b>
          </div>
          <button type="button" className="pill-button" onClick={next.onOpen}>
            {STRINGS.standingGo}
            <Icon name="chevronEnd" size={15} />
          </button>
        </>
      ) : (
        <p className="study-standing-next">{STRINGS.standingAllDone}</p>
      )}
    </section>
  );
}
