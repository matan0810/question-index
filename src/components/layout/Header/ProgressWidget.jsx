import { useState, useEffect, useRef } from 'react';
import { COLORS_UI, FONTS } from '../../../styles';
import ConfirmDialog from '../../ui/ConfirmDialog';

export default function ProgressWidget({ doneCount, labelCount, totalQuestions, resetProgress }) {
  const [resetArmed, setResetArmed] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const armTimer = useRef(null);

  useEffect(() => () => clearTimeout(armTimer.current), []);

  function handleResetClick() {
    if (!resetArmed) {
      setResetArmed(true);
      armTimer.current = setTimeout(() => setResetArmed(false), 5000);
    } else {
      clearTimeout(armTimer.current);
      setResetArmed(false);
      setShowConfirm(true);
    }
  }

  function handleConfirmReset() {
    setShowConfirm(false);
    resetProgress();
  }

  const progressPct = totalQuestions > 0 ? Math.round((doneCount / totalQuestions) * 100) : 0;

  return (
    <div style={{ minWidth: 150 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: 11, color: COLORS_UI.subdued, fontWeight: 600 }}>
          {doneCount}/{totalQuestions} ({progressPct}%)
        </span>

        {(doneCount > 0 || labelCount > 0) && (
          <button
            onClick={handleResetClick}
            className="reset-progress"
            data-armed={resetArmed || undefined}
            title={resetArmed ? 'לחץ שוב לאיפוס' : 'איפוס התקדמות'}
            style={{
              fontFamily: FONTS.sans,
              fontSize: 10,
              fontWeight: resetArmed ? 600 : 400,
              background: 'transparent',
              border: resetArmed
                ? '1px solid color-mix(in srgb, var(--danger) 38%, transparent)'
                : 'none',
              color: resetArmed ? 'var(--danger)' : COLORS_UI.muted,
              cursor: 'pointer',
              padding: resetArmed ? '2px 7px' : '1px 4px',
              whiteSpace: 'nowrap',
            }}
          >
            {resetArmed ? '↺ איפוס' : '↺'}
          </button>
        )}
      </div>

      <div style={{ height: 4, background: COLORS_UI.barBg }}>
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: COLORS_UI.doneText,
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      {showConfirm && (
        <ConfirmDialog
          title="איפוס כל הסימונים"
          body="כל הסימונים יוסרו — בוצע, קשה ולהמשך. השאלות עצמן לא יושפעו. פעולה זו אינה הפיכה."
          confirmLabel="איפוס הכל"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}
