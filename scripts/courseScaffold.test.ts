import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { FAMILY_ID } from '../src/utils/keys';
import {
  SpecError,
  configSource,
  examsSource,
  parseSpec,
  registrySource,
  topicsSource,
} from './courseScaffold';

const spec = parseSpec(
  JSON.parse(readFileSync(new URL('course-specs/discrete.json', import.meta.url), 'utf8')),
);
const registry = readFileSync(new URL('../src/courses/index.ts', import.meta.url), 'utf8');

const root = mkdtempSync(join(tmpdir(), 'scaffold-'));
afterAll(() => rmSync(root, { recursive: true, force: true }));

/** Writes the course's modules where only their type imports cannot resolve, and loads them. */
async function build() {
  const dir = join(root, 'courses', spec.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'config.ts'), configSource(spec));
  writeFileSync(join(dir, 'topics.ts'), topicsSource(spec));
  writeFileSync(join(dir, 'exams.ts'), examsSource());
  const load = (m: string): Promise<Record<string, unknown>> => import(join(dir, `${m}.ts`));
  return { config: await load('config'), topics: await load('topics'), exams: await load('exams') };
}

describe('a scaffolded course', () => {
  it('gives every trap an address-safe id, so the data check passes', async () => {
    const { config } = await build();
    const traps = config.TRAPS;
    expect(Array.isArray(traps) && traps.length).toBeTruthy();
    for (const trap of Array.isArray(traps) ? traps : [])
      expect(trap).toMatchObject({ id: expect.stringMatching(FAMILY_ID) });
  });

  it('holds what the spec says and nothing the site no longer reads', async () => {
    const { config, topics, exams } = await build();
    expect(config.COURSE).toEqual(spec.course);
    expect(config.CHAPTERS).toEqual(spec.chapters);
    expect(Object.keys(config).sort()).toEqual(
      [
        'CHAPTERS',
        'COURSE',
        'EXAM_FORMAT',
        'EXCLUDED_TOPICS',
        'QUESTION_TYPES',
        'RECENT_FROM_YEAR',
        'TRAPS',
      ].sort(),
    );
    expect(topics.TOPIC_HE).toEqual(spec.topics);
    expect(typeof topics.isExcluded === 'function' && topics.isExcluded('divisibility')).toBe(true);
    expect(exams.EXAMS).toEqual([]);
  });

  it('is added to the registry once, at its markers', () => {
    const added = registrySource(registry, 'zz');
    expect(added).toContain("import * as zzExams from './zz/exams';\n\n// @scaffold:imports");
    expect(added).toContain(
      "  zz: assemble('zz', zzConfig, zzTopics, zzExams),\n  // @scaffold:registry",
    );
    expect(registrySource(added, 'zz')).toBe(added);
    expect(() => registrySource('export {};', 'zz')).toThrow(SpecError);
  });
});

describe('the spec', () => {
  const base = {
    id: 'probe',
    course: { name: 'קורס', number: '1' },
    chapters: [{ key: 'א', label: 'פרק א', color: '#123456' }],
  };

  it('fills what it may leave out', () => {
    const parsed = parseSpec(base);
    expect(parsed.course.university).not.toBe('');
    expect(Object.keys(parsed.questionTypes).length).toBeGreaterThan(0);
    expect(parsed.examFormat.chapters).toEqual([{ key: 'א', points: 0, description: '' }]);
    expect(parsed.examFormat.shape).toEqual({
      hours: 3,
      parts: [{ points: 100, chapters: [{ chapter: 'א', questions: 1 }] }],
    });
  });

  it('refuses a shape with a count that is not above 0', () => {
    const shape = {
      hours: 3,
      parts: [{ points: 100, chapters: [{ chapter: 'א', questions: 0 }] }],
    };
    expect(() => parseSpec({ ...base, examFormat: { shape } })).toThrow(/questions/);
  });

  it('may keep the course off the home page while its exams are entered', () => {
    expect(parseSpec(base).course.hidden).toBeUndefined();
    expect(parseSpec({ ...base, course: { ...base.course, hidden: true } }).course.hidden).toBe(
      true,
    );
  });

  it('may say from which year the course is in its present form', () => {
    expect(parseSpec(base).recentFromYear).toBeUndefined();
    const parsed = parseSpec({ ...base, recentFromYear: 2020 });
    expect(configSource(parsed)).toContain('export const RECENT_FROM_YEAR = 2020;');
    expect(() => parseSpec({ ...base, recentFromYear: 'soon' })).toThrow(SpecError);
  });

  it('numbers traps without an id', () => {
    const parsed = parseSpec({
      ...base,
      traps: [
        { t: 'a', n: 'b' },
        { t: 'c', n: 'd' },
      ],
    });
    expect(parsed.traps.map((t) => t.id)).toEqual(['trap-1', 'trap-2']);
  });

  it.each([
    ['a bad id', { ...base, id: 'Probe!' }],
    ['no chapters', { ...base, chapters: [] }],
    ['a bad colour', { ...base, chapters: [{ key: 'א', label: 'פרק', color: 'red' }] }],
    ['a bad trap id', { ...base, traps: [{ id: 'Bad Id', t: 'a', n: 'b' }] }],
    [
      'a trap id twice',
      {
        ...base,
        traps: [
          { id: 'x', t: 'a', n: 'b' },
          { id: 'x', t: 'c', n: 'd' },
        ],
      },
    ],
    ['an unknown question kind', { ...base, questionTypes: { q: { label: 'ש', kind: 'essay' } } }],
  ])('is refused with %s', (_name, raw) => {
    expect(() => parseSpec(raw)).toThrow(SpecError);
  });
});
