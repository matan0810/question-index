/**
 * Starts a new course from a spec (README, "Adding a course"):
 *
 *   npm run scaffold:course -- scripts/course-specs/<id>.json [--force]
 *
 * Writes src/courses/<id>/config.ts, topics.ts and an empty exams.ts, and adds the course
 * to src/courses/index.ts. A file that exists is kept unless --force is given; adding the
 * course to the registry twice changes nothing.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { format, resolveConfig } from 'prettier';
import {
  SpecError,
  configSource,
  examsSource,
  parseSpec,
  registrySource,
  topicsSource,
} from './courseScaffold.ts';

const courses = new URL('../src/courses/', import.meta.url);
const args = process.argv.slice(2);
const force = args.includes('--force');
const specPath = args.find((a) => !a.startsWith('--'));
if (!specPath) {
  console.error('usage: npm run scaffold:course -- <spec.json> [--force]');
  process.exit(1);
}

let spec;
try {
  spec = parseSpec(JSON.parse(readFileSync(specPath, 'utf8')));
} catch (error) {
  if (!(error instanceof SpecError || error instanceof SyntaxError)) throw error;
  console.error(`spec error: ${error.message}`);
  process.exit(1);
}

async function write(path: URL, source: string, overwrite: boolean) {
  const name = path.pathname.slice(courses.pathname.length);
  if (existsSync(path) && !overwrite) {
    console.log(`• kept src/courses/${name} (--force to overwrite)`);
    return;
  }
  const options = await resolveConfig(path);
  writeFileSync(path, await format(source, { ...options, filepath: path.pathname }));
  console.log(`• wrote src/courses/${name}`);
}

// A course's colour is its first chapter's: warn when another course already has it.
const mine = spec.chapters[0]?.color.toLowerCase();
for (const entry of readdirSync(courses, { withFileTypes: true })) {
  const config = new URL(`${entry.name}/config.ts`, courses);
  if (!entry.isDirectory() || entry.name === spec.id || !existsSync(config)) continue;
  const color = /color:\s*'(#[0-9a-fA-F]{6})'/.exec(readFileSync(config, 'utf8'))?.[1];
  if (color?.toLowerCase() === mine)
    console.warn(`⚠ ${entry.name} already uses ${color}: give the first chapter another colour.`);
}

const dir = new URL(`${spec.id}/`, courses);
mkdirSync(dir, { recursive: true });
await write(new URL('config.ts', dir), configSource(spec), force);
await write(new URL('topics.ts', dir), topicsSource(spec), force);
await write(new URL('exams.ts', dir), examsSource(), force);
const registry = new URL('index.ts', courses);
await write(registry, registrySource(readFileSync(registry, 'utf8'), spec.id), true);

console.log(`\n✓ ${spec.id} is ready: fill src/courses/${spec.id}/exams.ts from the PDFs.`);
