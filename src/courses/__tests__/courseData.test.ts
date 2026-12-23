// Data-integrity checks for the question banks in src/courses/*.
// These guard the exam data itself (not the UI): every question must point at
// a topic/type/chapter the course actually declares, ids must be unique inside
// an exam, and every part must reference questions that exist.
import { describe, it, expect } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { FAMILY_ID, familyMembers, questionKey } from '../../utils/families';
import { loadMath, renderLatex, splitMath } from '../../math/latex';
import { FIGURE_LINE } from '../../utils/wording';
import type { FullQuestion } from '../types';
import { questionKeysByTopic } from '../../utils/insights';
import { courseLadders } from '../../utils/ladder';
import { topicPriority } from '../../utils/priority';
import { reservedCodes } from '../../utils/reserved';
import { practiceTopics } from '../../utils/studyPlan';

/** The paper's full wording of a question, where it was copied. */
const wordingTexts = (q: FullQuestion): string[] => [
  q.wording?.text ?? '',
  ...(q.wording?.parts ?? []).map((p) => p.text),
  ...(q.wording?.figure?.marks ?? []).flatMap((m) =>
    m.kind === 'text' ? [m.text] : m.kind === 'node' && m.label ? [m.label] : [],
  ),
];

/** Every text of a question a student reads: its summary, its parts' and its full wording. */
const shownTexts = (q: FullQuestion): string[] => [
  q.summary,
  ...(q.subparts ?? []).map((s) => s.summary ?? ''),
  ...wordingTexts(q),
];

await loadMath();

describe.each(COURSE_LIST.map((c) => [c.id, c]))('course %s', (_id, course) => {
  const { EXAMS, TOPIC_HE, QUESTION_TYPES, CHAPTERS, TRAPS } = course;
  const topics = new Set(Object.keys(TOPIC_HE));
  const types = new Set(Object.keys(QUESTION_TYPES));
  const chapters = new Set(CHAPTERS.map((c) => c.key));

  // Questions flagged `missing: true` are placeholders for text that is absent
  // from the source scan — they carry only id/number/points.
  const allQuestions = EXAMS.flatMap((exam) =>
    exam.questions.filter((q) => !q.missing).map((q) => [`${exam.code}/${q.id}`, q] as const),
  );

  it.each([course.EXAM_FORMAT, ...(course.EXAM_FORMATS ?? [])].map((f, i) => [i, f] as const))(
    'sets a shape for a simulation that its chapters can fill (format %i)',
    (_i, format) => {
      const { hours, parts } = format.shape;
      expect(hours).toBeGreaterThan(0);
      expect(parts.length).toBeGreaterThan(0);
      const chapters = new Set(course.CHAPTERS.map((c) => c.key));
      let total = 0;
      for (const part of parts) {
        const questions = part.chapters.reduce((n, c) => n + c.questions, 0);
        for (const c of part.chapters) {
          expect(chapters.has(c.chapter), c.chapter).toBe(true);
          expect(Number.isInteger(c.questions) && c.questions > 0).toBe(true);
        }
        if (part.choose !== undefined) {
          expect(Number.isInteger(part.choose) && part.choose > 0).toBe(true);
          expect(part.choose).toBeLessThanOrEqual(questions);
        }
        expect(part.points).toBeGreaterThan(0);
        total += part.points;
      }
      expect(total).toBeGreaterThanOrEqual(100);
    },
  );

  // Practice needs a ladder to offer: with its exams reserved as by default, at least one
  // topic still has questions of its own to practise.
  it('gives Practice a topic with a ladder', () => {
    if (!EXAMS.length) return;
    const reserved = new Set(reservedCodes(EXAMS, null));
    const ranked = topicPriority(EXAMS, course.isExcluded).map((t) => t.topic);
    const practice = practiceTopics(ranked, questionKeysByTopic(EXAMS), reserved);
    expect(courseLadders(EXAMS, TRAPS, practice.keys).size).toBeGreaterThan(0);
  });

  it('has a unique code per exam', () => {
    const codes = EXAMS.map((e) => e.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("names every topic's chapter, where its chapters are parts of the syllabus", () => {
    const of = course.TOPIC_CHAPTER;
    if (!of) return;
    expect(Object.keys(of).sort()).toEqual([...topics].sort());
    for (const chapter of Object.values(of)) expect(chapters.has(chapter), chapter).toBe(true);
  });

  // `source` ties an exam to its file in the HUJI exam library, for the exam loader
  // (matan0810/paperfetch): `<course>_<year>_<semester>_<session>_<form>`, of this course.
  it('names a library file of this course as an exam source, once', () => {
    const sources = EXAMS.flatMap((e) => (e.source === undefined ? [] : [e.source]));
    expect(new Set(sources).size).toBe(sources.length);
    for (const s of sources)
      expect(s).toMatch(new RegExp(`^${course.COURSE.number}_\\d{4}_[1-3]_[1-3]_\\d{1,2}$`));
  });

  // The required fields of the data standard (DESIGN.md, "Course data"); the recommended ones
  // are reported by completeness.test.ts (`npm run data:report`) without failing.
  it('has questions in every exam, and a plausible year', () => {
    const thisYear = new Date().getFullYear();
    for (const exam of EXAMS) {
      expect(exam.questions.length, `${exam.code} has no questions`).toBeGreaterThan(0);
      expect(exam.year, exam.code).toBeGreaterThanOrEqual(1990);
      expect(exam.year, exam.code).toBeLessThanOrEqual(thisYear);
    }
  });

  // The date is shown as written, so it is a real dd.mm.yy day near the exam's
  // year, or empty when unknown: never a bare year or a placeholder of zeros.
  it.each(EXAMS.flatMap((exam) => (exam.date ? [[exam.code, exam.date, exam.year] as const] : [])))(
    '%s has a real date (%s)',
    (_code, date, year) => {
      const match = /^(\d{2})\.(\d{2})\.(\d{2})$/.exec(date);
      expect(match, 'dd.mm.yy').not.toBeNull();
      const [day, month, yy] = (match ?? []).slice(1).map(Number);
      const full =
        2000 + (yy ?? 0) > new Date().getFullYear() ? 1900 + (yy ?? 0) : 2000 + (yy ?? 0);
      const asDate = new Date(full, (month ?? 0) - 1, day);
      expect(asDate.getDate(), 'a real calendar day').toBe(day);
      expect(asDate.getMonth() + 1, 'a real month').toBe(month);
      expect(Math.abs(full - year), 'near the exam year').toBeLessThanOrEqual(1);
    },
  );

  // Every formula of the paper's wording renders, so a student never meets raw LaTeX.
  it('renders every formula of its full wording', () => {
    for (const [where, q] of allQuestions)
      for (const text of wordingTexts(q))
        for (const p of splitMath(text).filter((p) => p.math))
          expect(renderLatex(p.text), `${where}: ${p.text}`).not.toBeNull();
    // KaTeX has no Hebrew letters: words stay outside the formula.
    for (const [where, q] of allQuestions)
      for (const text of wordingTexts(q))
        for (const p of splitMath(text).filter((p) => p.math))
          expect(p.text, where).not.toMatch(/[\u0590-\u05FF]/);
  });

  // The wording's parts are the paper's; a tagged part is named the same, or its items are
  // worded under it ("א.i"), so a filter can single it out in either form.
  it.each(allQuestions.filter(([, q]) => q.wording?.parts && q.subparts))(
    '%s words every tagged part',
    (_key, q) => {
      const worded = new Set((q.wording?.parts ?? []).map((p) => p.id));
      expect(worded.size, 'each part once').toBe(q.wording?.parts?.length);
      const items = [...worded].map((id) => id.split('.')[0]);
      for (const sp of q.subparts ?? []) expect([...worded, ...items], sp.id).toContain(sp.id);
    },
  );

  // A figure stands on its own line of the opening, and every mark is drawn: its edges join
  // nodes it has, and everything lies inside it.
  it('places and draws every figure of its wording', () => {
    for (const [where, q] of allQuestions) {
      const lines = (q.wording?.text ?? '').split('\n').filter((l) => l === FIGURE_LINE);
      const parts = (q.wording?.parts ?? []).filter((p) => p.text.includes(FIGURE_LINE));
      expect(parts, `${where}: a figure in a part`).toEqual([]);
      const figure = q.wording?.figure;
      expect(lines.length, `${where}: its figure's line`).toBe(figure ? 1 : 0);
      if (!figure) continue;
      expect(figure.label.trim(), where).not.toBe('');
      const ids = figure.marks.flatMap((m) => (m.kind === 'node' ? [m.id] : []));
      expect(new Set(ids).size, `${where}: unique node ids`).toBe(ids.length);
      const points = figure.marks.flatMap((m) =>
        m.kind === 'line' ? m.points : m.kind === 'edge' ? [] : [m.at],
      );
      for (const [x, y] of points) {
        expect(x, where).toBeGreaterThanOrEqual(0);
        expect(x, where).toBeLessThanOrEqual(figure.width);
        expect(y, where).toBeGreaterThanOrEqual(0);
        expect(y, where).toBeLessThanOrEqual(figure.height);
      }
      for (const m of figure.marks)
        if (m.kind === 'edge') expect(ids, where).toEqual(expect.arrayContaining([m.from, m.to]));
    }
  });

  it.each(allQuestions)('%s has its text', (_key, q) => {
    expect(q.summary.trim()).not.toBe('');
  });

  it.each(allQuestions.filter(([, q]) => q.points !== undefined && q.subparts?.length))(
    '%s gives its subparts no more points than it has',
    (_key, q) => {
      const given = (q.subparts ?? []).reduce((sum, sp) => sum + (sp.points ?? 0), 0);
      expect(given).toBeLessThanOrEqual(q.points ?? 0);
    },
  );

  it('starts its recent years within its exams', () => {
    if (course.RECENT_FROM_YEAR === undefined) return;
    const years = EXAMS.map((e) => e.year);
    expect(course.RECENT_FROM_YEAR).toBeGreaterThan(Math.min(...years));
    expect(course.RECENT_FROM_YEAR).toBeLessThanOrEqual(Math.max(...years));
  });

  it('has unique question ids within each exam', () => {
    for (const exam of EXAMS) {
      const ids = exam.questions.map((q) => q.id);
      expect(new Set(ids).size, `duplicate id in ${exam.code}`).toBe(ids.length);
    }
  });

  it.each(allQuestions)('%s uses a declared topic', (_key, q) => {
    expect(topics).toContain(q.topic);
    for (const t of q.topics ?? []) expect(topics).toContain(t);
    for (const sub of q.subparts ?? []) {
      if (sub.topic) expect(topics).toContain(sub.topic);
    }
  });

  it.each(allQuestions)('%s uses a declared question type', (_key, q) => {
    expect(types).toContain(q.type);
    for (const sub of q.subparts ?? []) {
      if (sub.type) expect(types).toContain(sub.type);
    }
  });

  it.each(allQuestions)('%s uses a declared chapter', (_key, q) => {
    expect(chapters).toContain(q.chapter);
    for (const c of q.chapters ?? []) expect(chapters).toContain(c);
  });

  it('only references existing questions from exam parts', () => {
    for (const exam of EXAMS) {
      const ids = new Set(exam.questions.map((q) => q.id));
      for (const part of exam.parts ?? []) {
        for (const ref of part.from ?? []) {
          expect(ids, `${exam.code} part "${part.name}"`).toContain(ref);
        }
        for (const ref of part.mandatory ?? []) {
          expect(ids, `${exam.code} part "${part.name}"`).toContain(ref);
        }
      }
    }
  });

  // Names are shown as plain text everywhere (chips, tooltips, the heat map), never as math.
  it('names its topics and chapters in plain text, without formulas', () => {
    for (const name of [...Object.values(TOPIC_HE), ...CHAPTERS.map((c) => c.label)])
      expect(name).not.toMatch(/[$\\]/);
  });

  // Whether a topic is in the syllabus is shown from its topic (isExcluded), in Hebrew; a
  // note in the text itself would reach the student as English.
  it('keeps notes for the data out of the text a student reads', () => {
    for (const [where, q] of allQuestions)
      for (const text of shownTexts(q))
        for (const p of splitMath(text).filter((p) => !p.math))
          expect(p.text, where).not.toMatch(/EXCLUDED|TODO|\[[A-Z]+\]/);
  });

  // An answer in the text spoils practice: it is kept in `answer`, which is never shown.
  it('keeps answers out of the text a student reads', () => {
    for (const [where, q] of allQuestions)
      expect(q.summary, where).not.toMatch(/\((\d+|\$[^()$]*=\s*\d[^()$]*\$)\)$/);
  });

  // Outside $…$ the text is shown as it is: a LaTeX command there reaches the student raw.
  it('keeps LaTeX inside its formulas', () => {
    for (const [where, q] of allQuestions)
      for (const text of shownTexts(q)) {
        const prose = splitMath(text).filter((p) => !p.math);
        for (const p of prose) expect(p.text, where).not.toMatch(/\\[a-zA-Z;,!"]/);
      }
    for (const trap of TRAPS)
      for (const text of [trap.t, trap.n]) {
        const prose = splitMath(text).filter((p) => !p.math);
        for (const p of prose) expect(p.text, trap.id).not.toMatch(/\\[a-zA-Z;,!"]/);
      }
  });

  // A formula is a left-to-right island in a right-to-left line: an arrow at its edge points
  // away from the words it leads to. Between Hebrew and a formula the arrow is written as ⟹ in
  // the prose, which MathText turns to read right to left.
  it('keeps an implication arrow off the edge of a formula', () => {
    const edge =
      /^\s*\\(Rightarrow|implies|Longrightarrow)\b|\\(Rightarrow|implies|Longrightarrow)\s*$/;
    const texts: [string, string][] = [
      ...allQuestions.flatMap(([where, q]) =>
        shownTexts(q).map((t) => [where, t] as [string, string]),
      ),
      ...TRAPS.flatMap((t) => [t.t, t.n].map((x) => [t.id, x] as [string, string])),
    ];
    for (const [where, text] of texts)
      for (const p of splitMath(text).filter((p) => p.math))
        expect(p.text, where).not.toMatch(edge);
  });

  // Families of recurring questions are curated by hand (scripts/families.ts only suggests).
  it('gives every trap a unique, address-safe id', () => {
    const ids = TRAPS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(FAMILY_ID);
  });

  const keys = new Set(
    EXAMS.flatMap((exam) =>
      exam.questions.filter((q) => !q.missing).map((q) => questionKey(exam, q)),
    ),
  );
  it.each(TRAPS.filter((t) => t.questions).map((t) => [t.id, t] as const))(
    'family %s lists real questions, each once, from at least three exams',
    (_id, trap) => {
      const listed = trap.questions ?? [];
      for (const key of listed) expect(keys, `unknown question ${key}`).toContain(key);
      expect(new Set(listed).size).toBe(listed.length);
      expect(
        new Set(familyMembers(trap, EXAMS).map((m) => m.exam.code)).size,
      ).toBeGreaterThanOrEqual(3);
    },
  );
});
