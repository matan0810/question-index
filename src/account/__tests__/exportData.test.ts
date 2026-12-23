import { describe, expect, it } from 'vitest';
import { buildExport, exportFileName } from '../exportData';

const AT = new Date('2026-12-19T10:00:00Z');
const TOKEN = 'e2e-session-token-0123456789abcdef';

describe('the download of my data', () => {
  it('holds every saved value, readable, and never the session token', () => {
    const text = buildExport(
      {
        progress_80135: '["a__1"]',
        'yearFrom:80135': '2015',
        theme: 'dark',
        account: JSON.stringify({ token: TOKEN, name: 'דנה' }),
        pending: '{"progress_80135":"[]"}',
        courses: '{"signedIn":true,"list":[]}',
      },
      '1.15.0',
      AT,
    );
    expect(text).not.toContain(TOKEN);
    expect(JSON.parse(text)).toEqual({
      site: 'Pastpaper',
      version: '1.15.0',
      exportedAt: '2026-12-19T10:00:00.000Z',
      signedIn: true,
      name: 'דנה',
      saved: { progress_80135: ['a__1'], theme: 'dark', 'yearFrom:80135': 2015 },
    });
  });

  it('works for a guest, with nothing saved too', () => {
    expect(JSON.parse(buildExport({}, '1.15.0', AT))).toEqual({
      site: 'Pastpaper',
      version: '1.15.0',
      exportedAt: '2026-12-19T10:00:00.000Z',
      signedIn: false,
      saved: {},
    });
  });

  it('names the file by the day', () => {
    expect(exportFileName(AT)).toBe('pastpaper-data-2026-12-19.json');
  });

  it("names the file by the device's day, not the day in UTC", () => {
    const zone = process.env.TZ;
    process.env.TZ = 'Asia/Jerusalem';
    try {
      // Half past midnight in Israel is still the day before in UTC.
      expect(exportFileName(new Date(2026, 11, 20, 0, 30))).toBe('pastpaper-data-2026-12-20.json');
    } finally {
      process.env.TZ = zone;
    }
  });
});
