import { serverOrigin } from '../../shared/origin';
import type { Report } from '../../shared/report';

/**
 * The Worker's origin, when the build was given one (`VITE_API_URL`, from the repository
 * variable `API_URL`): without it, nothing on the site calls a server (SERVER.md).
 */
export const API_ORIGIN = serverOrigin(import.meta.env.VITE_API_URL);

export type SendResult = 'sent' | 'limited' | 'failed';

/** Sends a report; what the student is told depends only on how it went. */
export async function sendReport(
  report: Report,
  origin: string | undefined = API_ORIGIN,
  send: typeof fetch = fetch,
): Promise<SendResult> {
  if (!origin) return 'failed';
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
