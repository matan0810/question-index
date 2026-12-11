import { describe, expect, it } from 'vitest';
import { cleanReportText, parseReport } from './report';

const known = (course: string, question: string) => course === '1' && question === 'q';

describe('a report', () => {
  it('takes a known question, a kind and optional words', () => {
    expect(parseReport({ course: '1', question: 'q', kind: 'topic' }, known)).toEqual({
      course: '1',
      question: 'q',
      kind: 'topic',
      text: '',
    });
  });

  it('needs words when the kind is "other"', () => {
    expect(parseReport({ course: '1', question: 'q', kind: 'other' }, known)).toBeUndefined();
    expect(parseReport({ course: '1', question: 'q', kind: 'other', text: 'x' }, known)).toEqual({
      course: '1',
      question: 'q',
      kind: 'other',
      text: 'x',
    });
  });

  it('counts the cap in characters, after cleaning', () => {
    const text = `${'א'.repeat(500)}‮`;
    expect(parseReport({ course: '1', question: 'q', kind: 'wording', text }, known)?.text).toBe(
      'א'.repeat(500),
    );
  });

  it('cleans line ends, hidden marks and blank runs, and keeps Hebrew and math', () => {
    expect(cleanReportText('‏שלום\r\n\r\n\r\n$x^2$\t ')).toBe('שלום\n\n$x^2$');
  });
});
