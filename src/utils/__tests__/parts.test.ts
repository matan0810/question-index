import { COURSE_REGISTRY } from '../../test/courses';
import { describe, it, expect } from 'vitest';
import {
  focusedParts,
  questionExamPartName,
  questionLayout,
  questionTopics,
  splitSummaryParts,
} from '../parts';
import { exam } from '../../test/fixtures';
import type { SummaryParts } from '../parts';

function split(summary: string): SummaryParts {
  const parts = splitSummaryParts(summary);
  if (!parts) throw new Error(`expected parts in: ${summary}`);
  return parts;
}

describe('questionExamPartName', () => {
  it('returns null when the exam has one part or fewer', () => {
    expect(questionExamPartName(exam({ parts: [] }), 'q1')).toBeNull();
    expect(
      questionExamPartName(exam({ parts: [{ name: 'כל המבחן', from: ['q1'] }] }), 'q1'),
    ).toBeNull();
  });

  it('returns null when the exam is undefined or has no parts', () => {
    expect(questionExamPartName(undefined, 'q1')).toBeNull();
    expect(questionExamPartName(exam({}), 'q1')).toBeNull();
  });

  it('returns the part containing the question', () => {
    const subject = exam({
      parts: [
        { name: "חלק א'", from: ['q1', 'q2'] },
        { name: "חלק ב'", from: ['q3'] },
      ],
    });
    expect(questionExamPartName(subject, 'q3')).toBe('חלק ב');
  });

  it('returns null when no part contains the question', () => {
    const subject = exam({
      parts: [
        { name: "חלק א'", from: ['q1'] },
        { name: "חלק ב'", from: ['q2'] },
      ],
    });
    expect(questionExamPartName(subject, 'q9')).toBeNull();
  });

  it("normalizes inconsistent part spellings to 'חלק <X>'", () => {
    const make = (name: string) =>
      exam({
        parts: [
          { name, from: ['q1'] },
          { name: 'אחר', from: ['q2'] },
        ],
      });
    expect(questionExamPartName(make("חלק א'"), 'q1')).toBe('חלק א');
    expect(questionExamPartName(make('חלק (א)'), 'q1')).toBe('חלק א');
    expect(questionExamPartName(make("פרק ג'"), 'q1')).toBe('חלק ג');
    expect(questionExamPartName(make('חלק III'), 'q1')).toBe('חלק III');
    expect(questionExamPartName(make('חלק 1'), 'q1')).toBe('חלק 1');
  });

  it('keeps non-part labels (e.g. חובה) as-is', () => {
    const subject = exam({
      parts: [
        { name: 'חובה', from: ['q1'] },
        { name: 'רשות', from: ['q2'] },
      ],
    });
    expect(questionExamPartName(subject, 'q1')).toBe('חובה');
  });

  it('falls back to the raw name when the part token is empty after stripping', () => {
    const subject = exam({
      parts: [
        { name: 'חלק', from: ['q1'] },
        { name: 'אחר', from: ['q2'] },
      ],
    });
    expect(questionExamPartName(subject, 'q1')).toBe('חלק');
  });
});

describe('splitSummaryParts', () => {
  it('returns null for a single-part summary', () => {
    expect(splitSummaryParts('מצאו את הפולינום האופייני')).toBeNull();
    expect(splitSummaryParts('')).toBeNull();
    expect(splitSummaryParts(undefined)).toBeNull();
  });

  it('splits "א) … ב) …" markers and keeps the full text of each part', () => {
    const r = split('א) משפט גרם-שמידט; ב) קיים בסיס אורתונורמלי');
    expect(r.stem).toBe('');
    expect(r.parts).toEqual([
      { label: 'א', text: 'משפט גרם-שמידט' },
      { label: 'ב', text: 'קיים בסיס אורתונורמלי' },
    ]);
  });

  it('splits parenthesised markers and extracts the shared stem', () => {
    const r = split('$T$ צמוד לעצמו: (א) ע"ע ממשיים; (ב) $T^2=I$');
    expect(r.stem).toBe('$T$ צמוד לעצמו');
    expect(r.parts).toEqual([
      { label: 'א', text: 'ע"ע ממשיים' },
      { label: 'ב', text: '$T^2=I$' },
    ]);
  });

  it('splits the "א. … · ב. …" (middot) style', () => {
    const r = split('א. $\\int_0^9 e^{\\sqrt{x}}dx$ · ב. $\\int_0^1 dx$');
    expect(r.parts).toEqual([
      { label: 'א', text: '$\\int_0^9 e^{\\sqrt{x}}dx$' },
      { label: 'ב', text: '$\\int_0^1 dx$' },
    ]);
  });

  it('handles three parts in order', () => {
    const r = split('רקע: א) ראשון; ב) שני; ג) שלישי');
    expect(r.stem).toBe('רקע');
    expect(r.parts.map((p) => p.label)).toEqual(['א', 'ב', 'ג']);
    expect(r.parts.map((p) => p.text)).toEqual(['ראשון', 'שני', 'שלישי']);
  });

  it('does not treat a lone marker as a split', () => {
    expect(splitSummaryParts('הוכיחו א) בלבד')).toBeNull();
  });

  it('splits numbered "(1) … (2) …" markers', () => {
    const r = split('(1) הוכיחו $A$ לכסינה; (2) יהי $B$ בסיס אורתונורמלי');
    expect(r.stem).toBe('');
    expect(r.parts).toEqual([
      { label: '1', text: 'הוכיחו $A$ לכסינה' },
      { label: '2', text: 'יהי $B$ בסיס אורתונורמלי' },
    ]);
  });

  it('ignores digit-parens inside maths when splitting numbered parts', () => {
    // $\det(A)=20$ and $\mathrm{rank}(2I-A)$ must not be read as markers.
    const r = split(
      '(1) $A\\in M_5(\\mathbb{R})$ עם $\\det(A)=20$. הוכיחו לכסינה; (2) $T:V\\to V$ אופרטור',
    );
    expect(r.parts.map((p) => p.label)).toEqual(['1', '2']);
    expect(r.parts[0]?.text).toBe('$A\\in M_5(\\mathbb{R})$ עם $\\det(A)=20$. הוכיחו לכסינה');
    expect(r.parts[1]?.text).toBe('$T:V\\to V$ אופרטור');
  });

  it('does not split a single-formula summary that merely contains parens', () => {
    expect(splitSummaryParts('$f(1)$ ו-$g(2)$ שווים')).toBeNull();
  });
});

describe('questionLayout', () => {
  const sub = (id: string, summary: string, topic?: string) => ({ id, summary, topic });

  it('puts each subpart under the part it names, and the part itself once', () => {
    const layout = questionLayout('נתון $A$: א) טענות על $A$; ב) מצאו בסיס', [
      sub('א.i', 'טענה ראשונה'),
      sub('א.ii', 'טענה שנייה'),
      sub('ב', 'בסיס', 'bilinear'),
    ]);
    expect(layout.stem).toBe('נתון $A$');
    expect(layout.parts).toEqual([
      {
        label: 'א',
        text: 'טענות על $A$',
        subs: [
          { label: 'i', text: 'טענה ראשונה' },
          { label: 'ii', text: 'טענה שנייה' },
        ],
      },
      { label: 'ב', text: 'מצאו בסיס', topic: 'bilinear', subs: [] },
    ]);
  });

  it('lists subparts under a plain text, and ones no part names at the end', () => {
    expect(questionLayout('קבעו אם נכון', [sub('א', 'x')])).toEqual({
      stem: 'קבעו אם נכון',
      parts: [{ label: 'א', text: 'x', subs: [] }],
    });
    expect(questionLayout('א) x; ב) y', [sub('ג', 'z')]).parts.map((p) => p.label)).toEqual([
      'א',
      'ב',
      'ג',
    ]);
  });

  it('takes items spelled in a part’s text as its subparts, with the text’s wording', () => {
    const layout = questionLayout('א) x; ב) נתון $A$. (i) מצאו בסיס; (ii) האם לכסינה?', [
      sub('א', 'x'),
      sub('ב.i', 'בסיס', 'basis'),
      sub('ב.ii', 'לכסינה'),
    ]);
    expect(layout.parts[1]).toEqual({
      label: 'ב',
      text: 'נתון $A$.',
      subs: [
        { label: 'i', text: 'מצאו בסיס', topic: 'basis' },
        { label: 'ii', text: 'האם לכסינה?' },
      ],
    });
    expect(questionLayout('נתון $T$. (i) פ"א? (ii) ע"ע?', [sub('i', 'a'), sub('ii', 'b')])).toEqual(
      {
        stem: 'נתון $T$.',
        parts: [
          { label: 'i', text: 'פ"א?', subs: [] },
          { label: 'ii', text: 'ע"ע?', subs: [] },
        ],
      },
    );
  });

  // A part's text that spells its items, followed by the same items listed, reads twice.
  it('never shows an item of the real data twice, in the text and again beneath it', () => {
    for (const course of Object.values(COURSE_REGISTRY))
      for (const exam of course.EXAMS)
        for (const q of exam.questions) {
          if (q.missing || !q.subparts?.length) continue;
          const { stem, parts } = questionLayout(q.summary, q.subparts);
          const where = `${course.id} ${exam.code} ${q.id}`;
          const marked = (text: string, label: string) => text.includes(`(${label})`);
          for (const p of parts) {
            expect(marked(stem, p.label) && p.label.length > 0, where).toBe(false);
            for (const s of p.subs) expect(marked(p.text, s.label), where).toBe(false);
          }
        }
  });

  it('shows every subpart of the real data exactly once', () => {
    for (const course of Object.values(COURSE_REGISTRY))
      for (const exam of course.EXAMS)
        for (const q of exam.questions) {
          if (q.missing || !q.subparts) continue;
          const { parts } = questionLayout(q.summary, q.subparts);
          const own = parts.filter((p) => q.subparts?.some((s) => s.id === p.label)).length;
          const shown = own + parts.reduce((n, p) => n + p.subs.length, 0);
          const where = `${course.id} ${exam.code} ${q.id}`;
          expect(shown, where).toBe(q.subparts.length);
          // A text in parts names every subpart: none is left over after its parts.
          const split = splitSummaryParts(q.summary);
          if (split) expect(parts.length, where).toBe(split.parts.length);
        }
  });
});

describe('questionTopics', () => {
  const sub = (id: string, topic?: string) => ({ id, summary: id, topic });

  it('names one topic when every part is about it', () => {
    const layout = questionLayout('א) x; ב) y', [sub('ב', 'm')]);
    expect(questionTopics(layout, 'm')).toEqual({
      topics: ['m'],
      perPart: false,
      parts: new Map(),
      secondary: [],
    });
  });

  it('lists the question’s topic first, then each part’s, once', () => {
    const layout = questionLayout('א) x; ב) y; ג) z', [sub('ב', 'b'), sub('ג', 'b')]);
    expect(questionTopics(layout, 'm')).toEqual({
      topics: ['m', 'b'],
      perPart: true,
      parts: new Map([
        ['m', ['א']],
        ['b', ['ב', 'ג']],
      ]),
      secondary: [],
    });
  });

  it('lets a subpart without a topic take its part’s', () => {
    const layout = questionLayout('א) x', [sub('א', 'a'), sub('א.1')]);
    expect(questionTopics(layout, 'a')).toEqual({
      topics: ['a'],
      perPart: false,
      parts: new Map(),
      secondary: [],
    });
  });

  it('names a subpart beside its own topic when it differs from its part’s', () => {
    const layout = questionLayout('א) x; ב) y', [sub('א', 'a'), sub('א.i', 'c'), sub('ב', 'a')]);
    expect(questionTopics(layout, 'a').parts).toEqual(
      new Map([
        ['a', ['א', 'ב']],
        ['c', ['א.i']],
      ]),
    );
  });

  it('adds the topics it touches besides, once and after the others', () => {
    const layout = questionLayout('א) x; ב) y', [sub('ב', 'b')]);
    expect(questionTopics(layout, 'm', ['b', 's', 's']).secondary).toEqual(['s']);
  });

  it('marks most questions with parts of the real data as mixed, and none without parts', () => {
    let mixed = 0;
    for (const course of Object.values(COURSE_REGISTRY))
      for (const e of course.EXAMS)
        for (const q of e.questions) {
          if (q.missing || !q.topic) continue;
          const t = questionTopics(questionLayout(q.summary, q.subparts ?? []), q.topic, q.topics);
          expect(t.topics[0]).toBe(q.topic);
          // The head names every topic the question is counted under.
          for (const x of q.topics ?? []) expect([...t.topics, ...t.secondary]).toContain(x);
          if (!q.subparts?.length) expect(t.perPart).toBe(false);
          if (t.perPart) mixed++;
        }
    expect(mixed).toBeGreaterThan(100);
  });
});

describe('focusedParts', () => {
  const parts = [
    { id: 'א', type: 'proof_theorem', topic: 'u' },
    { id: 'ב', type: 'counterexample', topic: 'u' },
    { id: 'ג', type: 'proof_short', topic: 'i' },
  ];

  it('singles out the parts of a chosen type, of a chosen topic, or of both', () => {
    expect(focusedParts(parts, { topics: [], types: ['counterexample'] })).toEqual(new Set(['ב']));
    expect(focusedParts(parts, { topics: ['u'], types: [] })).toEqual(new Set(['א', 'ב']));
    expect(focusedParts(parts, { topics: ['u'], types: ['proof_short'] })).toBeNull();
  });

  it('dims nothing without a filter, or when every part is chosen', () => {
    expect(focusedParts(parts, { topics: [], types: [] })).toBeNull();
    expect(focusedParts(parts, { topics: ['u', 'i'], types: [] })).toBeNull();
  });
});

describe('the topics of a question with a cancelled part', () => {
  it('leave the cancelled part out of the head', () => {
    const layout = questionLayout('נתון. א) a ב) b', [
      { id: 'א', topic: 't', summary: '' },
      { id: 'ב', topic: 'u', summary: '', cancelled: true },
    ]);
    const tags = questionTopics(layout, 't');
    expect(tags.topics).toEqual(['t']);
    expect(tags.perPart).toBe(false);
  });
});
