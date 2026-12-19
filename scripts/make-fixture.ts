/**
 * Builds the dummy courses the tests and CI run on (`tests/fixtures/courses.json`) from real
 * ones, keeping their shape and dropping their content: ids, years, exam codes, chapters,
 * topics, types, points, lecturers and families stay; every text a paper or the owner wrote
 * (summaries, wording, figure labels, the families' patterns and notes, the formats'
 * descriptions) becomes filler words and made-up formulas of about the same length. No
 * course is open to guests, so CI has no real data; the real courses are tested where they
 * are published (paperfetch, `COURSES_FILE`).
 *
 *   node scripts/make-fixture.ts <courses.json>   e.g. paperfetch's out/courses.json
 */
import { readFile, writeFile } from 'node:fs/promises';
import { parseCourseDoc, type CourseDoc } from '../shared/courseDoc.ts';
import type { Figure, Wording } from '../shared/courseTypes.ts';
import { FIXTURE } from './pulledCourses.ts';

const WORDS = [
  'נתון',
  'קבוצה',
  'פונקציה',
  'הוכיחו',
  'מצאו',
  'עבור',
  'כל',
  'אשר',
  'מתקיים',
  'חשבו',
  'ערך',
  'סדרה',
  'טענה',
  'דוגמה',
  'הראו',
  'קיים',
  'יהי',
  'נניח',
  'לכן',
  'גם',
  'או',
  'אם',
  'מספר',
  'שלם',
  'ממשי',
  'רציפה',
  'גבול',
  'סכום',
  'מטריצה',
  'וקטור',
  'גרף',
  'צלע',
  'קודקוד',
];
const TOKENS = ['x', '+', 'y_{n}', '-', 'a^{2}', '\\cdot', 'b_{k}', '=', 'c', '\\le', 'n'];

let counter = 0;
const next = () => (counter = (counter * 1103515245 + 12345) % 2147483648);

/** A made-up formula about as long as the one it stands for, that KaTeX draws. */
function formula(length: number): string {
  let out = '';
  for (let i = 0; out.length < Math.max(1, length); i++)
    out += `${TOKENS[(next() + i) % TOKENS.length] ?? 'x'} `;
  return out.trim();
}

/**
 * Filler words for every word, made-up formulas for every `$…$`; the rest stays, single
 * letters and Roman numerals too, which name the parts (`(א)`, `(ii)`). The same text always gets the same filler, so a
 * format the course lists twice is still one format.
 */
const scrubbed = new Map<string, string>();
function scrub(text: string): string {
  const known = scrubbed.get(text);
  if (known !== undefined) return known;
  counter = [...text].reduce((h, ch) => (h * 31 + (ch.codePointAt(0) ?? 0)) % 2147483648, 7);
  const out = text
    .split(/(\$\$[^$]*\$\$|\$[^$]*\$|@figure)/)
    .map((piece) => {
      if (piece === '@figure') return piece;
      if (piece.startsWith('$$')) return `$$${formula(piece.length - 4)}$$`;
      if (piece.startsWith('$') && piece.length > 1) return `$${formula(piece.length - 2)}$`;
      return piece.replace(/\p{L}{2,}/gu, (word) =>
        /^[ivx]+$/i.test(word) ? word : (WORDS[next() % WORDS.length] ?? 'מילה'),
      );
    })
    .join('');
  scrubbed.set(text, out);
  return out;
}

const scrubFigure = (figure: Figure): Figure => ({
  ...figure,
  label: scrub(figure.label),
  marks: figure.marks.map((mark) =>
    mark.kind === 'text' ? { ...mark, text: scrub(mark.text) } : mark,
  ),
});

const scrubWording = (wording: Wording): Wording => ({
  ...wording,
  ...(wording.text !== undefined ? { text: scrub(wording.text) } : {}),
  ...(wording.parts ? { parts: wording.parts.map((p) => ({ ...p, text: scrub(p.text) })) } : {}),
  ...(wording.figure ? { figure: scrubFigure(wording.figure) } : {}),
});

const scrubFormat = (format: CourseDoc['examFormat']): CourseDoc['examFormat'] => ({
  ...format,
  ...(format.summary !== undefined ? { summary: scrub(format.summary) } : {}),
  chapters: format.chapters.map((c) => ({
    ...c,
    description: scrub(c.description),
    ...(c.warning !== undefined ? { warning: scrub(c.warning) } : {}),
  })),
});

function dummy(doc: CourseDoc): CourseDoc {
  return {
    ...doc,
    traps: doc.traps.map((t) => ({ ...t, t: scrub(t.t), n: scrub(t.n) })),
    examFormat: scrubFormat(doc.examFormat),
    ...(doc.examFormats ? { examFormats: doc.examFormats.map(scrubFormat) } : {}),
    exams: doc.exams.map((exam) => ({
      ...exam,
      ...(exam.chapter_structure !== undefined
        ? { chapter_structure: scrub(exam.chapter_structure) }
        : {}),
      ...(exam.parts
        ? {
            parts: exam.parts.map((p) => ({
              ...p,
              ...(p.note !== undefined ? { note: scrub(p.note) } : {}),
            })),
          }
        : {}),
      questions: exam.questions.map((question) => {
        if (question.missing) return question;
        // The answer and the doubt are never shown; the fixture has neither.
        const q = { ...question };
        delete q.answer;
        delete q.check;
        return {
          ...q,
          summary: scrub(q.summary),
          ...(q.wording ? { wording: scrubWording(q.wording) } : {}),
          ...(q.subparts
            ? {
                subparts: q.subparts.map((s) => ({
                  ...s,
                  ...(s.summary !== undefined ? { summary: scrub(s.summary) } : {}),
                })),
              }
            : {}),
        };
      }),
    })),
  } as CourseDoc;
}

const [file] = process.argv.slice(2);
if (!file) throw new Error('usage: node scripts/make-fixture.ts <courses.json>');
const raw: unknown = JSON.parse(await readFile(file, 'utf8'));
if (!Array.isArray(raw)) throw new Error(`${file}: not a list of courses`);
const docs = raw.map((value: unknown) => dummy(parseCourseDoc(value)));
// Read back by the same rules, so the fixture is a valid course document.
docs.forEach((doc) => parseCourseDoc(JSON.parse(JSON.stringify(doc))));
await writeFile(FIXTURE, `${JSON.stringify(docs)}\n`);
console.log(`tests/fixtures/courses.json: ${docs.map((d) => d.id).join(', ')}`);
