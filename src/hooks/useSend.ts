import { useEffect, useState } from 'react';
import type { SendResult } from '../api/server';

/** How long "נשלח" stays before a send dialog closes by itself. */
const CLOSE_AFTER_MS = 1200;

export type SendStage = 'form' | 'sending' | SendResult;

/**
 * The state of a dialog that sends words to the server: sending, sent (then it closes by
 * itself), or refused. `run` does the sending and says how it went.
 */
export function useSend(onClose: () => void) {
  const [stage, setStage] = useState<SendStage>('form');

  useEffect(() => {
    if (stage !== 'sent') return;
    const timer = window.setTimeout(onClose, CLOSE_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [stage, onClose]);

  const send = async (run: () => Promise<SendResult>) => {
    setStage('sending');
    setStage(await run());
  };
  return { stage, busy: stage === 'sending' || stage === 'sent', send };
}
