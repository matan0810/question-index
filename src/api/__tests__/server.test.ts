import { describe, expect, it, vi } from 'vitest';
import { sendReport } from '../server';

const report = { course: 'discrete', question: 'a__1', kind: 'wording' as const, text: '' };
const answering = (status: number) =>
  vi.fn<typeof fetch>(async () => new Response(null, { status }));

describe('sending a report', () => {
  it('posts it to the Worker as JSON, with no cookies and no referrer', async () => {
    const send = answering(201);
    expect(await sendReport(report, 'https://api.test', send)).toBe('sent');
    const [url, init] = send.mock.calls[0] ?? [];
    expect(url).toBe('https://api.test/reports');
    expect(init).toMatchObject({
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    expect(JSON.parse(String(init?.body))).toEqual(report);
  });

  it('tells a limit from a failure', async () => {
    expect(await sendReport(report, 'https://api.test', answering(429))).toBe('limited');
    expect(await sendReport(report, 'https://api.test', answering(400))).toBe('failed');
    const offline = vi.fn<typeof fetch>(async () => {
      throw new TypeError('offline');
    });
    expect(await sendReport(report, 'https://api.test', offline)).toBe('failed');
  });

  it('sends nothing without a server', async () => {
    const send = answering(201);
    expect(await sendReport(report, undefined, send)).toBe('failed');
    expect(send).not.toHaveBeenCalled();
  });
});
