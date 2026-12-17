import { isJson } from './json.ts';
import { REPORT_KINDS, type ReportKind } from './report.ts';

/**
 * New reports as the daily workflow reads them from the database, and the issue it opens.
 * The rows come from our own database, yet are checked like any outside data; the students'
 * words are put in code blocks, so no markdown, link or mention in them does anything.
 */
export interface DigestRow {
  id: number;
  course: string;
  question: string;
  kind: ReportKind;
  text: string;
}

const COURSE = /^[a-z0-9-]{1,40}$/;
const QUESTION = /^[^\s`|<>]{0,100}$/;

function row(value: unknown): DigestRow | undefined {
  if (!isJson(value)) return undefined;
  const { id, course, question, kind, text } = value;
  if (typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1) return undefined;
  if (typeof course !== 'string' || !COURSE.test(course)) return undefined;
  if (typeof question !== 'string' || !QUESTION.test(question)) return undefined;
  const known = REPORT_KINDS.find((k) => k === kind);
  if (!known || typeof text !== 'string') return undefined;
  return { id, course, question, kind: known, text };
}

/** The rows of `wrangler d1 execute --json`: `[{ results: [...] }]`; anything else is none. */
export function parseRows(value: unknown): DigestRow[] {
  const first: unknown = Array.isArray(value) ? value[0] : undefined;
  const results = isJson(first) && Array.isArray(first.results) ? first.results : [];
  return results.flatMap((r) => {
    const parsed = row(r);
    return parsed ? [parsed] : [];
  });
}

const KIND_NAMES: Record<ReportKind, string> = {
  topic: 'Wrong topic',
  wording: 'Wrong wording',
  other: 'Other',
  format: 'Exam format',
};

/** A code block that no text inside can close: its fence is longer than any run of backticks. */
function quoted(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}text\n${text}\n${fence}`;
}

/** The issue's body: each report with a link to its exam on the site. */
export function digestMarkdown(rows: readonly DigestRow[], site: string): string {
  const base = site.endsWith('/') ? site : `${site}/`;
  const items = rows.map((r) => {
    const words = r.text ? `\n\n${quoted(r.text)}` : '';
    if (r.question === '') {
      const link = `${base}#/course/${r.course}`;
      return `### ${KIND_NAMES[r.kind]}: ${r.course}\n\n[Open the course](${link})${words}`;
    }
    const [code = '', id = ''] = r.question.split('__');
    const link = `${base}#/course/${r.course}?tab=exams&exam=${encodeURIComponent(code)}`;
    return `### ${KIND_NAMES[r.kind]}: ${r.course}, ${code}, question ${id}\n\n[Open the exam](${link})${words}`;
  });
  return [
    `Reports of mistakes sent from the site (issue #9). Check each against the source, fix it on \`dev\`, and close this issue when all are handled.`,
    ...items,
    '---\n_Collected by the Reports workflow._',
  ].join('\n\n');
}
