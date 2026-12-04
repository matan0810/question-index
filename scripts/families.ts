/**
 * Prints candidate families of recurring questions for a course: questions that share a
 * topic and whose summaries are alike. It only suggests; a family becomes data when a
 * person checks it and lists its questions in the course's TRAPS (src/courses/<id>/config.ts).
 *
 *   node scripts/families.ts <course id> [threshold, default 0.35]
 */
import type { Exam, FullQuestion } from '../src/courses/types.ts';
import { questionKey } from '../src/utils/families.ts';

const [courseId, thresholdArg] = process.argv.slice(2);
if (!courseId || !/^[a-z0-9]+$/.test(courseId)) {
  throw new Error('Usage: node scripts/families.ts <course id> [threshold]');
}
const threshold = Number(thresholdArg ?? 0.35);
const { EXAMS }: { EXAMS: Exam[] } = await import(`../src/courses/${courseId}/exams.ts`);

// Formulas keep their symbols and lose their markup, so "\binom{n}{k}" and "binom n k" meet.
const normalise = (text: string) =>
  text
    .replace(/\\(left|right|mathrm|text|displaystyle)/g, '')
    .replace(/[\\{}$^_()[\],.;:'"״׳-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const trigrams = (text: string) => {
  const grams = new Set<string>();
  const padded = ` ${text} `;
  for (let i = 0; i < padded.length - 2; i++) grams.add(padded.slice(i, i + 3));
  return grams;
};

const jaccard = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const gram of a) if (b.has(gram)) shared++;
  return shared / (a.size + b.size - shared || 1);
};

interface Item {
  key: string;
  exam: Exam;
  question: FullQuestion;
  topics: Set<string>;
  grams: Set<string>;
}

const items: Item[] = EXAMS.flatMap((exam) =>
  exam.questions.flatMap((question) =>
    question.missing
      ? []
      : [
          {
            key: questionKey(exam, question),
            exam,
            question,
            topics: new Set([question.topic, ...(question.topics ?? [])]),
            grams: trigrams(normalise(question.summary)),
          },
        ],
  ),
);

// Union-find over pairs that share a topic and are alike enough.
const parent = items.map((_, i) => i);
const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i] ?? i)));
for (let i = 0; i < items.length; i++) {
  for (let j = i + 1; j < items.length; j++) {
    const a = items[i];
    const b = items[j];
    if (!a || !b || a.exam.code === b.exam.code) continue;
    if (![...a.topics].some((t) => b.topics.has(t))) continue;
    if (jaccard(a.grams, b.grams) >= threshold) parent[find(i)] = find(j);
  }
}

const groups = new Map<number, Item[]>();
items.forEach((item, i) => groups.set(find(i), [...(groups.get(find(i)) ?? []), item]));
const families = [...groups.values()]
  .filter((group) => new Set(group.map((item) => item.exam.code)).size >= 3)
  .sort((a, b) => b.length - a.length);

for (const family of families) {
  console.log(`\n## ${family.length} questions, topic ${family[0]?.question.topic}`);
  for (const { key, question } of family)
    console.log(`  ${key}\t${question.summary.slice(0, 110)}`);
}
console.log(`\n${families.length} candidate families`);
