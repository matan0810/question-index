import { useCallback, useState } from 'react';
import {
  STRINGS,
  planExamOn,
  settingsDone,
  settingsMarks,
  settingsProgress,
} from '../../../strings';
import ConfirmDialog from '../../ui/ConfirmDialog';

export interface SettingsProgress {
  course: string;
  done: number;
  hard: number;
  later: number;
  resetDone: () => void;
  clearMarks: () => void;
  /** The study plan's exam day, if there is a plan. */
  exam: string | null;
  clearPlan: () => void;
}

type Erase = 'done' | 'marks';

// What the student marked in this course, and the two ways to erase it, apart: "solved" is
// progress; "hard" and "later" are a list to come back to. Each asks before it erases.
export default function ProgressSettings({
  progress,
  signedIn,
}: {
  progress: SettingsProgress;
  signedIn: boolean;
}) {
  const { course, done, hard, later } = progress;
  const [asking, setAsking] = useState<Erase | null>(null);
  const stopAsking = useCallback(() => setAsking(null), []);
  const ask = {
    done: {
      title: STRINGS.resetDoneTitle,
      body: STRINGS.resetDoneBody,
      confirm: STRINGS.resetDoneConfirm,
      run: progress.resetDone,
    },
    marks: {
      title: STRINGS.clearMarksTitle,
      body: STRINGS.clearMarksBody,
      confirm: STRINGS.clearMarksConfirm,
      run: progress.clearMarks,
    },
  } as const;
  const current = asking && ask[asking];
  return (
    <section className="settings-section">
      <h3>{settingsProgress(course)}</h3>
      <p className="settings-note">
        {signedIn ? STRINGS.settingsProgressNoteAccount : STRINGS.settingsProgressNote}
      </p>
      {done + hard + later === 0 && !progress.exam && <p>{STRINGS.settingsNothing}</p>}
      {progress.exam && (
        <div className="settings-row">
          <span>{planExamOn(progress.exam)}</span>
          {/* Only a date is lost, and it is asked again in a tap: no confirmation. */}
          <button type="button" className="settings-erase" onClick={progress.clearPlan}>
            {STRINGS.planDelete}
          </button>
        </div>
      )}
      {done > 0 && (
        <div className="settings-row">
          <span>{settingsDone(done)}</span>
          <button type="button" className="settings-erase" onClick={() => setAsking('done')}>
            {STRINGS.resetDone}
          </button>
        </div>
      )}
      {hard + later > 0 && (
        <div className="settings-row">
          <span>{settingsMarks(hard, later)}</span>
          <button type="button" className="settings-erase" onClick={() => setAsking('marks')}>
            {STRINGS.clearMarks}
          </button>
        </div>
      )}
      {current && (
        <ConfirmDialog
          title={current.title}
          body={current.body}
          confirmLabel={current.confirm}
          onConfirm={() => {
            setAsking(null);
            current.run();
          }}
          onCancel={stopAsking}
        />
      )}
    </section>
  );
}
