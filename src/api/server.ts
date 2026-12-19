import type { Report } from '../../shared/report';

/** The Worker's origin, package.json's `api` (SERVER.md). */
export const API_ORIGIN: string = __API_ORIGIN__;

export type SendResult = 'sent' | 'limited' | 'failed';

/** Sends a report; what the student is told depends only on how it went. */
export async function sendReport(
  report: Report,
  origin: string = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<SendResult> {
  try {
    const answer = await send(`${origin}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (answer.status === 201) return 'sent';
    return answer.status === 429 ? 'limited' : 'failed';
  } catch {
    return 'failed';
  }
}
