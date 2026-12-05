/**
 * The brand's facts, from their one source each: the name and the tagline in brand.json,
 * the colours in the design tokens (src/styles/global.css), the address in package.json.
 * Read by the build (the page's title, description and link card) and by scripts/brand.ts.
 */
import { readFileSync } from 'node:fs';

export interface Brand {
  name: string;
  tagline: string;
  /** The card's language for chat apps, such as he_IL. */
  locale: string;
  /** The site's address, from package.json's homepage, without a trailing slash. */
  homepage: string;
  ink: string;
  accent: string;
  /** The page colour, which fills the home-screen icons behind the mark's rounded corners. */
  paper: string;
}

/** Where the brand files live, relative to the site's root. */
export const CARD = 'brand/card.jpg';
export const CARD_SIZE = { width: 1200, height: 630 } as const;
export const ICONS = [
  { path: 'apple-touch-icon.png', size: 180 },
  { path: 'brand/icon-192.png', size: 192 },
  { path: 'brand/icon-512.png', size: 512 },
] as const;

/**
 * A course's own link card and its page: a chat reads no address after "#", so each course
 * has a small page of its own, c/<id>/, that carries its card and opens the course.
 */
export const COURSE_CARDS = 'brand/courses.json';
export const courseCard = (id: string) => `brand/course-${id}.jpg`;
export const coursePage = (id: string) => `c/${id}/`;

/** What a course's card says, drawn by scripts/brand.ts from the course registry. */
export interface CourseCard {
  id: string;
  name: string;
  number: string;
  university: string;
  color: string;
  exams: number;
  questions: number;
}

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function text(value: unknown, what: string, max: number): string {
  if (typeof value !== 'string' || !value.trim() || value.length > max)
    throw new Error(`${what} must be a text of 1 to ${max} characters`);
  return value.trim();
}

function token(css: string, name: string): string {
  const found = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,8})\\s*;`).exec(css)?.[1];
  if (!found) throw new Error(`src/styles/global.css: --${name} must be a hex colour`);
  return found;
}

export function readBrand(): Brand {
  const raw: unknown = JSON.parse(read('brand.json'));
  const pkg: unknown = JSON.parse(read('package.json'));
  if (typeof raw !== 'object' || raw === null) throw new Error('brand.json: expected an object');
  if (typeof pkg !== 'object' || pkg === null || !('homepage' in pkg))
    throw new Error('package.json: expected a homepage');
  const homepage = text(pkg.homepage, 'package.json: homepage', 200).replace(/\/$/, '');
  if (!/^https:\/\//.test(homepage)) throw new Error('package.json: homepage must be https');
  const css = read('src/styles/global.css');
  const field = (key: string) => (key in raw ? (raw as Record<string, unknown>)[key] : undefined);
  const locale = text(field('locale'), 'brand.json: locale', 10);
  if (!/^[a-z]{2}_[A-Z]{2}$/.test(locale)) throw new Error('brand.json: locale like he_IL');
  return {
    name: text(field('name'), 'brand.json: name', 40),
    tagline: text(field('tagline'), 'brand.json: tagline', 120),
    locale,
    homepage,
    ink: token(css, 'ink'),
    accent: token(css, 'accent'),
    paper: token(css, 'bg'),
  };
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** One course's card, checked: from the registry when drawn, from the file when built. */
export function parseCourseCard(c: unknown, i: number): CourseCard {
  const where = `${COURSE_CARDS}[${i}]`;
  if (!isRecord(c)) throw new Error(`${where}: expected an object`);
  const id = text(c.id, `${where}.id`, 40);
  if (!/^[a-z][a-z0-9]*$/.test(id)) throw new Error(`${where}: a bad id`);
  const count = (v: unknown, what: string) => {
    if (typeof v !== 'number' || !Number.isInteger(v) || v < 0)
      throw new Error(`${where}.${what}: a count`);
    return v;
  };
  const color = text(c.color, `${where}.color`, 7);
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) throw new Error(`${where}: a bad colour`);
  return {
    id,
    name: text(c.name, `${where}.name`, 80),
    number: text(c.number, `${where}.number`, 20),
    university: text(c.university, `${where}.university`, 80),
    color,
    exams: count(c.exams, 'exams'),
    questions: count(c.questions, 'questions'),
  };
}

/** The cards as scripts/brand.ts wrote them: the build turns each into a page. */
export function readCourseCards(): CourseCard[] {
  const raw: unknown = JSON.parse(read(`public/${COURSE_CARDS}`));
  if (!Array.isArray(raw)) throw new Error(`${COURSE_CARDS}: expected a list`);
  return raw.map(parseCourseCard);
}

/** A card's facts from a course of the registry, as the home page counts them. */
export function cardOfCourse(course: unknown, i: number): CourseCard {
  const part = (v: unknown, key: string): unknown => (isRecord(v) ? v[key] : undefined);
  const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
  const info = part(course, 'COURSE');
  const exams = list(part(course, 'EXAMS'));
  return parseCourseCard(
    {
      id: part(course, 'id'),
      name: part(info, 'name'),
      number: part(info, 'number'),
      university: part(info, 'university'),
      color: part(list(part(course, 'CHAPTERS'))[0], 'color'),
      exams: exams.length,
      questions: exams.reduce((n: number, e) => n + list(part(e, 'questions')).length, 0),
    },
    i,
  );
}
