import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../test/courses';
import { questionTypes, questionTopics } from '../questions';
import { renameAddress, renameSaved, renameValue, renamer } from '../renames';

const renamed = {
  exams: { '2024_א_I': '2024w_א_I' },
  questions: { '2024_א_I__Q9': '2024w_א_I__Q4' },
  topics: { old_topic: 'new_topic' },
  types: { true_false: 'counterexample' },
};
const rename = renamer(renamed);

describe('renamer', () => {
  it('renames codes, question keys, topics and types, and nothing else', () => {
    expect(rename('2024_א_I')).toBe('2024w_א_I');
    expect(rename('2024_א_I__Q3')).toBe('2024w_א_I__Q3');
    expect(rename('2024_א_I__Q9')).toBe('2024w_א_I__Q4');
    expect(rename('2024w_א_I__Q4')).toBe('2024w_א_I__Q4');
    expect(rename('old_topic')).toBe('new_topic');
    expect(rename('true_false')).toBe('counterexample');
    expect(rename('2024_ב_I__Q3')).toBe('2024_ב_I__Q3');
    expect(rename('2024_א_Ix__Q3')).toBe('2024_א_Ix__Q3');
    expect(rename('')).toBe('');
  });
});

describe('renameValue', () => {
  it('renames strings and keys at any depth', () => {
    const saved = {
      today: ['old_topic', 'x'],
      more: { old_topic: 2 },
      hard: { '2024_א_I__Q1': { n: 1 } },
      at: '2024_א_I__Q2',
      n: 3,
      on: true,
      none: null,
    };
    expect(renameValue(saved, rename)).toEqual({
      today: ['new_topic', 'x'],
      more: { new_topic: 2 },
      hard: { '2024w_א_I__Q1': { n: 1 } },
      at: '2024w_א_I__Q2',
      n: 3,
      on: true,
      none: null,
    });
  });

  it('keeps the value already under the new name, and each merged name once', () => {
    expect(renameValue({ old_topic: 1, new_topic: 5 }, rename)).toEqual({ new_topic: 5 });
    expect(renameValue(['old_topic', 'new_topic'], rename)).toEqual(['new_topic']);
  });

  it('leaves a list that no rename touched as it was, repeats and all', () => {
    expect(renameValue(['a', 'a'], rename)).toEqual(['a', 'a']);
  });

  it('changes nothing the second time', () => {
    const once = renameValue({ old_topic: ['2024_א_I__Q1'] }, rename);
    expect(renameValue(once, rename)).toEqual(once);
  });
});

describe('renameSaved', () => {
  it('rewrites only values that name something renamed, and skips what is not JSON', () => {
    const all = new Map([
      ['p', '["2024_א_I__Q1","x__Q1"]'],
      ['q', '["x__Q1"]'],
      ['bad', '{not json'],
    ]);
    const writes: string[] = [];
    const store = {
      getItem: (k: string) => all.get(k) ?? null,
      setItem: (k: string, v: string) => {
        writes.push(k);
        all.set(k, v);
      },
    };
    renameSaved(store, ['p', 'q', 'bad', 'missing'], rename);
    expect(all.get('p')).toBe('["2024w_א_I__Q1","x__Q1"]');
    expect(all.get('bad')).toBe('{not json');
    expect(writes).toEqual(['p']);
  });
});

describe('renameAddress', () => {
  const of = (id: string) => (id === 'algebra2' ? renamed : undefined);

  it('renames the old names in a course address', () => {
    const read = (hash: string) => {
      const out = renameAddress(hash, of);
      return out === null ? null : decodeURIComponent(out);
    };
    expect(read('#/course/algebra2?tab=exams&exam=2024_א_I')).toBe(
      '#/course/algebra2?tab=exams&exam=2024w_א_I',
    );
    // As the browser gives it, the Hebrew encoded.
    expect(read(`#/course/algebra2?exam=${encodeURIComponent('2024_א_I')}`)).toBe(
      '#/course/algebra2?exam=2024w_א_I',
    );
    expect(read('#/course/algebra2?topic=old_topic,b&type=true_false')).toBe(
      '#/course/algebra2?topic=new_topic,b&type=counterexample',
    );
  });

  it('turns a filter by a type that became a format into a filter by the format', () => {
    const formats = { ...renamed, typeFormats: { multiple_choice: 'choice' } };
    const read = (hash: string) => {
      const out = renameAddress(hash, () => formats);
      return out === null ? null : decodeURIComponent(out);
    };
    expect(read('#/course/discrete?tab=search&type=multiple_choice')).toBe(
      '#/course/discrete?tab=search&format=american,multi',
    );
    expect(read('#/course/discrete?type=compute,multiple_choice,true_false')).toBe(
      '#/course/discrete?type=compute,counterexample&format=american,multi',
    );
    expect(read('#/course/discrete?type=compute')).toBeNull();
  });

  it('reads the old filter by every closed question as both closed forms', () => {
    const read = (hash: string) => {
      const out = renameAddress(hash, () => renamed);
      return out === null ? null : decodeURIComponent(out);
    };
    expect(read('#/course/infi2?format=choice')).toBe('#/course/infi2?format=american,multi');
    expect(read('#/course/infi2?format=open,choice')).toBe(
      '#/course/infi2?format=open,american,multi',
    );
    expect(read('#/course/infi2?format=open')).toBeNull();
  });

  it('leaves alone an address with nothing renamed, another course, or no query', () => {
    expect(renameAddress('#/course/algebra2?exam=2019w_א_I', of)).toBeNull();
    expect(renameAddress('#/course/infi2?exam=2024_א_I', of)).toBeNull();
    expect(renameAddress('#/course/algebra2', of)).toBeNull();
    expect(renameAddress('#/', of)).toBeNull();
  });
});

describe("each course's renames", () => {
  for (const course of Object.values(COURSE_REGISTRY)) {
    const r = course.RENAMED;
    if (!r) continue;
    const codes = new Set(course.EXAMS.map((e) => e.code));
    const keys = new Set(course.EXAMS.flatMap((e) => e.questions.map((q) => `${e.code}__${q.id}`)));
    const topics = new Set(Object.keys(course.TOPIC_HE));
    const types = new Set(Object.keys(course.QUESTION_TYPES));
    const usedTopics = new Set(course.EXAMS.flatMap((e) => e.questions.flatMap(questionTopics)));
    const usedTypes = new Set(course.EXAMS.flatMap((e) => e.questions.flatMap(questionTypes)));

    it(`${course.id}: every new name exists, and no old name is still in use`, () => {
      for (const [old, now] of Object.entries(r.exams ?? {})) {
        expect(codes.has(now), now).toBe(true);
        expect(codes.has(old), old).toBe(false);
      }
      for (const [old, now] of Object.entries(r.questions ?? {})) {
        expect(keys.has(now), now).toBe(true);
        expect(keys.has(old), old).toBe(false);
        // An old key's exam must be renamed too, or the key would still be in use.
        expect(codes.has(old.split('__')[0] ?? ''), old).toBe(false);
      }
      for (const [old, now] of Object.entries(r.topics ?? {})) {
        expect(topics.has(now), now).toBe(true);
        expect(topics.has(old) || usedTopics.has(old), old).toBe(false);
      }
      for (const [old, now] of Object.entries(r.types ?? {})) {
        expect(types.has(now), now).toBe(true);
        expect(types.has(old) || usedTypes.has(old), old).toBe(false);
        // Topics and types share one map of old names, so an old type must not be a topic.
        expect(topics.has(old), old).toBe(false);
      }
      for (const [old, now] of Object.entries(r.typeFormats ?? {})) {
        expect(now).toBe('choice');
        expect(types.has(old) || usedTypes.has(old), old).toBe(false);
      }
    });
  }
});
