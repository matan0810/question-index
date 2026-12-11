import { describe, expect, it } from 'vitest';
import { digestMarkdown, parseRows } from './digest';

const ok = {
  id: 3,
  course: 'discrete',
  question: '2006_א_I__2',
  kind: 'typo' as const,
  text: 'x',
};

describe('the daily digest', () => {
  it('reads the rows wrangler prints, and only good ones', () => {
    const bad = [{ ...ok, id: 0 }, { ...ok, kind: 'rude' }, { ...ok, course: 'A B' }, 'x'];
    expect(parseRows([{ results: [ok, ...bad], success: true }])).toEqual([ok]);
    expect(parseRows({ results: [ok] })).toEqual([]);
    expect(parseRows(null)).toEqual([]);
  });

  it('links each report to its exam', () => {
    const md = digestMarkdown([ok], 'https://matan0810.github.io/question-index/');
    expect(md).toContain('### Typo or copying slip: discrete, 2006_א_I, question 2');
    expect(md).toContain(
      `https://matan0810.github.io/question-index/#/course/discrete?tab=exams&exam=${encodeURIComponent('2006_א_I')}`,
    );
  });

  it("keeps a student's words inert, however many backticks they hold", () => {
    const text = 'see ```\n@owner [x](https://evil.example)';
    const md = digestMarkdown([{ ...ok, kind: 'other', text }], 'https://s/');
    expect(md).toContain(`\`\`\`\`text\n${text}\n\`\`\`\``);
  });
});
